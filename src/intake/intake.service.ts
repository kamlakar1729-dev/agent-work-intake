import { Injectable } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';

import { PrismaService } from '../prisma/prisma.service';
import { PlannerService } from '../planner/planner.service';
import { LogsService } from '../logs/logs.service';

@Injectable()
export class IntakeService {
  private ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
  });

  constructor(
    private prisma: PrismaService,
    private planner: PlannerService,
    private logs: LogsService,
  ) {}

  async extractStructuredData(text: string) {
    const prompt = `
You are an AI Work Intake Analyst.

Analyze the incoming work request and return ONLY valid JSON.

Schema:

{
  "taskTitle": "",
  "summary": "",
  "actionItems": [],
  "priority": "",
  "detectedDeadline": "",
  "missingInformation": [],
  "automationCandidates": [],
  "humanConfirmationRequired": []
}

Rules:
- Do not invent information.
- If information is missing, put it in missingInformation.
- Return JSON only.
- No explanations.
- No markdown.

Request:
${text}
`;

    const response = await this.ai.models.generateContent({
      model: 'gemini-flash-latest',
      contents: prompt,
    });

    const content = response.text;

    if (!content) {
      throw new Error('No response received from Gemini');
    }

    const cleanedResponse = content
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();

    return JSON.parse(cleanedResponse);
  }

  async process(text: string) {
    // Step 1: Extract structured data using Gemini
    const structuredData = await this.extractStructuredData(text);

    // Step 2: Save original request
    const request = await this.prisma.workRequest.create({
      data: {
        originalText: text,
        structuredData: JSON.stringify(structuredData),
        status: 'ANALYZED',
      },
    });

    // Step 3: Add activity log
    await this.logs.addLog(
      request.id,
      'AI Interpretation Completed',
    );

    // Step 4: Generate execution plan
    const plan = this.planner.generatePlan(
      structuredData.actionItems || [],
    );

    // Step 5: Save action items
    for (const item of plan) {
      await this.prisma.actionItem.create({
        data: {
          requestId: request.id,
          action: item.action,
          route: item.route,
          status: 'PENDING',
        },
      });
    }

    // Step 6: Add activity log
    await this.logs.addLog(
      request.id,
      'Execution Plan Generated',
    );

    // Step 7: Return response
    return {
      requestId: request.id,
      structuredData,
      plan,
    };
  }
}
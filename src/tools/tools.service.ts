import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ToolsService {
  constructor(private prisma: PrismaService) {}

  generateEmail(summary: string) {
    return {
      subject: 'Follow-up Discussion',
      body: `
Hello,

Thank you for the discussion.

Summary:
${summary}

Regards,
Team
      `,
    };
  }

  generateMarkdown(summary: string) {
    return `
# Work Brief

## Summary

${summary}

## Status

Pending Review
`;
  }

  createReminder(task: string, days: number) {
    return {
      reminderFor: task,
      afterDays: days,
      status: 'SCHEDULED',
    };
  }

  async searchWork(keyword: string) {
    return this.prisma.workRequest.findMany({
      where: {
        originalText: {
          contains: keyword,
        },
      },
    });
  }
}
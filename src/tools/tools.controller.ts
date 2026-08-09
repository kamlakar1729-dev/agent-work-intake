import {
  Controller,
  Get,
  Query,
} from '@nestjs/common';

import { ToolsService } from './tools.service';

@Controller('tools')
export class ToolsController {
  constructor(
    private readonly toolsService: ToolsService,
  ) {}

  @Get('email')
  email(@Query('summary') summary: string) {
    return this.toolsService.generateEmail(summary);
  }

  @Get('markdown')
  markdown(@Query('summary') summary: string) {
    return this.toolsService.generateMarkdown(summary);
  }

  @Get('reminder')
  reminder(
    @Query('task') task: string,
    @Query('days') days: string,
  ) {
    return this.toolsService.createReminder(
      task,
      Number(days),
    );
  }

  @Get('search')
  search(@Query('keyword') keyword: string) {
    return this.toolsService.searchWork(keyword);
  }
}
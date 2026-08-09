import { Controller, Get, Param } from '@nestjs/common';
import { ActivityService } from './activity.service';

@Controller('activity')
export class ActivityController {
  constructor(
    private readonly activityService: ActivityService,
  ) {}

  @Get(':requestId')
  getLogs(@Param('requestId') requestId: string) {
    return this.activityService.getLogs(
      Number(requestId),
    );
  }
}
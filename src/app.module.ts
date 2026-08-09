import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { IntakeModule } from './intake/intake.module';
import { PlannerModule } from './planner/planner.module';
import { LogsModule } from './logs/logs.module';
import { ApprovalModule } from './approval/approval.module';
import { ToolsModule } from './tools/tools.module';
import { ActivityModule } from './activity/activity.module';
import { RequestsModule } from './requests/requests.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    IntakeModule,
    PlannerModule,
    LogsModule,
    ApprovalModule,
    ToolsModule,
    ActivityModule,
    RequestsModule,
  ],
})
export class AppModule {}
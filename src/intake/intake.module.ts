import { Module } from '@nestjs/common';
import { IntakeController } from './intake.controller';
import { IntakeService } from './intake.service';

import { PlannerModule } from '../planner/planner.module';
import { LogsModule } from '../logs/logs.module';

import { PrismaService } from '../prisma/prisma.service';

@Module({
  imports: [PlannerModule, LogsModule],
  controllers: [IntakeController],
  providers: [IntakeService, PrismaService],
})
export class IntakeModule {}
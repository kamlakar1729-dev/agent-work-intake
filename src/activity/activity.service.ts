import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivityService {
  constructor(private prisma: PrismaService) {}

  async getLogs(requestId: number) {
    return this.prisma.activityLog.findMany({
      where: {
        requestId,
      },
      orderBy: {
        createdAt: 'asc',
      },
    });
  }
}
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RequestsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.workRequest.findMany({
      include: {
        actions: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.workRequest.findUnique({
      where: { id },
      include: {
        actions: true,
      },
    });
  }
}
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ApprovalService {
  constructor(private prisma: PrismaService) {}

  async approve(id: number) {
    const action = await this.prisma.actionItem.findUnique({
      where: { id },
    });

    if (!action) {
      throw new NotFoundException(
        `Action Item with id ${id} not found`,
      );
    }

    const updatedAction = await this.prisma.actionItem.update({
      where: { id },
      data: {
        status: 'APPROVED',
      },
    });

    await this.prisma.activityLog.create({
      data: {
        requestId: action.requestId,
        message: `Action Approved: ${action.action}`,
      },
    });

    return updatedAction;
  }

  async reject(id: number) {
    const action = await this.prisma.actionItem.findUnique({
      where: { id },
    });

    if (!action) {
      throw new NotFoundException(
        `Action Item with id ${id} not found`,
      );
    }

    const updatedAction = await this.prisma.actionItem.update({
      where: { id },
      data: {
        status: 'REJECTED',
      },
    });

    await this.prisma.activityLog.create({
      data: {
        requestId: action.requestId,
        message: `Action Rejected: ${action.action}`,
      },
    });

    return updatedAction;
  }

  async edit(id: number, newAction: string) {
    const action = await this.prisma.actionItem.findUnique({
      where: { id },
    });

    if (!action) {
      throw new NotFoundException(
        `Action Item with id ${id} not found`,
      );
    }

    const updatedAction = await this.prisma.actionItem.update({
      where: { id },
      data: {
        action: newAction,
        status: 'EDITED',
      },
    });

    await this.prisma.activityLog.create({
      data: {
        requestId: action.requestId,
        message: `Action Edited: ${newAction}`,
      },
    });

    return updatedAction;
  }
}
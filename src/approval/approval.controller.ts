import { Controller, Post, Param, Body } from '@nestjs/common';
import { ApprovalService } from './approval.service';

@Controller('approval')
export class ApprovalController {
  constructor(
    private readonly approvalService: ApprovalService,
  ) {}

  @Post(':id/approve')
  approve(@Param('id') id: string) {
    return this.approvalService.approve(Number(id));
  }

  @Post(':id/reject')
  reject(@Param('id') id: string) {
    return this.approvalService.reject(Number(id));
  }

  @Post(':id/edit')
  edit(
    @Param('id') id: string,
    @Body() body: { action: string },
  ) {
    return this.approvalService.edit(
      Number(id),
      body.action,
    );
  }
}
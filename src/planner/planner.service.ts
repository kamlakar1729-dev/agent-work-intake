import { Injectable } from '@nestjs/common';

@Injectable()
export class PlannerService {
  generatePlan(actions: string[]) {
    return actions.map((action) => {
      const lower = action.toLowerCase();

      if (
        lower.includes('email') ||
        lower.includes('send')
      ) {
        return {
          action,
          route: 'human_review',
          reason:
            'Communication should be approved before sending',
        };
      }

      if (
        lower.includes('reminder')
      ) {
        return {
          action,
          route: 'auto_execute',
          reason:
            'Reminder can be generated automatically',
        };
      }

      if (
        lower.includes('everyone')
      ) {
        return {
          action,
          route: 'requires_clarification',
          reason:
            'Recipients are not specified',
        };
      }

      return {
        action,
        route: 'cannot_execute',
        reason:
          'No suitable tool available',
      };
    });
  }
}
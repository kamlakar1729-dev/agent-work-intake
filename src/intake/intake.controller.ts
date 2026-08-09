import { Controller, Post, Body } from '@nestjs/common';
import { IntakeService } from './intake.service';
import { CreateIntakeDto } from './dto/create-intake.dto/create-intake.dto';

@Controller('intake')
export class IntakeController {
  constructor(private readonly intakeService: IntakeService) {}

  @Post()
  create(@Body() body: CreateIntakeDto) {
    return this.intakeService.process(body.text);
  }
}

import { Controller, Get, Post, Body } from '@nestjs/common';
import { QuestionsService } from '../question/question.service';
import { EvaluationService } from '../evaluation/evaluation.service';

@Controller('')
export class AiController {
  constructor(
    private questionsService: QuestionsService,
    private evaluationService: EvaluationService,
  ) {}

  @Get('generate-part1')
  generatePart1() {
    return this.questionsService.generatePart1();
  }

  @Get('generate-part2')
  generatePart2() {
    return this.questionsService.generatePart2();
  }

  @Get('generate-part3')
  generatePart3() {
    return this.questionsService.generatePart3();
  }

  @Post('evaluate')
  evaluate(@Body() payload: any) {
    return this.evaluationService.evaluate(payload);
  }

  @Post('aggregate-results')
  aggregateResults(@Body() payload: any) {
    return this.evaluationService.aggregateResults(payload);
  }
}

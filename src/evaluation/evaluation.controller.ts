import { Controller, Post, Body } from '@nestjs/common';
import { EvaluationService } from './evaluation.service';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';

@ApiTags('Evaluation')
@Controller()
export class EvaluationController {
  constructor(private readonly evaluationService: EvaluationService) {}

  @Post('evaluate')
  @ApiOperation({ summary: 'Evaluate user answers via AI' })
  @ApiBody({
    description: 'Array of user answers',
    examples: {
      default: {
        summary: 'Sample input',
        value: { answers: [{ question: { id: 1, part: 1, text: 'Sample question?' }, text: 'My answer...', audioUrl: 'audio/path.mp3' }] },
      },
    },
  })
  async evaluate(@Body() payload: { answers: any[] }) {
    const result = await this.evaluationService.evaluate(payload.answers);
    return { success: true, data: result };
  }

  @Post('aggregate-results')
  @ApiOperation({
    summary: 'Aggregate results and calculate final band via AI',
  })
  @ApiBody({
    description: 'Input data for aggregation',
    examples: {
      default: {
        summary: 'Sample aggregation input',
        value: {},
      },
    },
  })
  async aggregateResults(@Body() payload: any) {
    const finalResult = await this.evaluationService.aggregateResults(payload);
    return { success: true, data: finalResult };
  }
}

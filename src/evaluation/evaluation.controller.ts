import { Controller, Post, Body } from '@nestjs/common';
import { EvaluationService } from './evaluation.service';
import { CreateEvaluationDto } from './dto/create-evaluation.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('evaluation') 
@Controller()
export class EvaluationController {
  constructor(private evalService: EvaluationService) {}

  @Post('evaluate')
  @ApiOperation({ summary: 'Evaluate answers submitted by the user' })
  @ApiResponse({
    status: 200,
    description: 'Evaluation completed successfully',
  })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async evaluate(@Body() dto: CreateEvaluationDto) {
    return this.evalService.evaluate(dto.answers);
  }

  @Post('aggregate-results')
  @ApiOperation({ summary: 'Aggregate all evaluation results' })
  @ApiResponse({
    status: 200,
    description: 'Aggregation completed successfully',
  })
  async aggregate() {
    return this.evalService.aggregateResults();
  }
}

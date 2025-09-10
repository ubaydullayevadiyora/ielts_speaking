import { Controller, Get } from '@nestjs/common';
import { QuestionsService } from './question.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('IELTS Questions')
@Controller()
export class QuestionsController {
  constructor(private qs: QuestionsService) {}

  @Get('generate-part1')
  @ApiOperation({ summary: 'Generate Part 1 IELTS questions' })
  @ApiResponse({ status: 200, description: 'Questions with audio returned' })
  async generatePart1() {
    return this.qs.generatePart1();
  }

  @Get('generate-part2')
  @ApiOperation({ summary: 'Generate Part 2 IELTS questions' })
  @ApiResponse({ status: 200, description: 'Questions with audio returned' })
  async generatePart2() {
    return this.qs.generatePart2();
  }

  @Get('generate-part3')
  @ApiOperation({ summary: 'Generate Part 3 IELTS questions' })
  @ApiResponse({ status: 200, description: 'Questions with audio returned' })
  async generatePart3() {
    return this.qs.generatePart3();
  }
}

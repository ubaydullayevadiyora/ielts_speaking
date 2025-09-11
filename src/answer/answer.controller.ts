import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { AnswerService } from './answer.service';
import { ApiTags, ApiOperation, ApiParam, ApiBody } from '@nestjs/swagger';
import { Answer } from './entities/answer.entity';

@ApiTags('Answer')
@Controller('answer')
export class AnswerController {
  constructor(private readonly answerService: AnswerService) {}

  @Get()
  @ApiOperation({ summary: 'Get all answers' })
  async findAll(): Promise<Answer[]> {
    return this.answerService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get answer by ID' })
  @ApiParam({ name: 'id', type: Number })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Answer> {
    return this.answerService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new answer' })
  @ApiBody({
    description: 'Answer creation payload',
    examples: {
      example1: {
        summary: 'Sample answer',
        value: { questionId: 1, text: 'My answer', audioUrl: 'http://...' },
      },
    },
  })
  async create(
    @Body() data: { questionId: number; text: string; audioUrl?: string },
  ): Promise<Answer> {
    return this.answerService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an answer by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: Answer })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    data: Partial<{
      text: string;
      audioUrl: string;
      score: number;
      feedback: string;
    }>,
  ): Promise<Answer> {
    return this.answerService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an answer by ID' })
  @ApiParam({ name: 'id', type: Number })
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ message: string }> {
    await this.answerService.remove(id);
    return { message: `Answer with ID ${id} deleted successfully` };
  }

  @Post(':id/evaluate')
  @ApiOperation({ summary: 'Evaluate answer by ID using AI' })
  @ApiParam({ name: 'id', type: Number })
  async evaluate(@Param('id', ParseIntPipe) id: number): Promise<Answer> {
    return this.answerService.evaluate(id);
  }
}

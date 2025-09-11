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
import { ResultService } from './result.service';
import { ApiTags, ApiOperation, ApiBody, ApiParam } from '@nestjs/swagger';
import { Result } from './entities/result.entity';

@ApiTags('Result')
@Controller('result')
export class ResultController {
  constructor(private readonly resultService: ResultService) {}

  @Get()
  @ApiOperation({ summary: 'Get all results' })
  async findAll(): Promise<Result[]> {
    return this.resultService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get result by ID' })
  @ApiParam({ name: 'id', type: Number })
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Result> {
    return this.resultService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new result' })
  @ApiBody({ type: Result })
  async create(@Body() data: Partial<Result>): Promise<Result> {
    return this.resultService.create(data);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a result by ID' })
  @ApiParam({ name: 'id', type: Number })
  @ApiBody({ type: Result })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Result>,
  ): Promise<Result> {
    return this.resultService.update(id, data);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a result by ID' })
  @ApiParam({ name: 'id', type: Number })
  async remove(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<{ message: string }> {
    await this.resultService.remove(id);
    return { message: `Result with ID ${id} deleted successfully` };
  }
}

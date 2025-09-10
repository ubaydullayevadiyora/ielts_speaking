import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { ResultService } from './result.service';
import { CreateResultDto } from './dto/create-result.dto';
import { UpdateResultDto } from './dto/update-result.dto';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';

@ApiTags('results') 
@Controller('result')
export class ResultController {
  constructor(private readonly resultService: ResultService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new result' })
  @ApiResponse({ status: 201, description: 'Result created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiBody({ type: CreateResultDto })
  create(@Body() createResultDto: CreateResultDto) {
    return this.resultService.create(createResultDto);
  }

  @Get()
  @ApiOperation({ summary: 'Retrieve all results' })
  @ApiResponse({ status: 200, description: 'List of all results' })
  findAll() {
    return this.resultService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Retrieve a result by ID' })
  @ApiParam({ name: 'id', description: 'ID of the result', type: Number })
  @ApiResponse({ status: 200, description: 'Result found' })
  @ApiResponse({ status: 404, description: 'Result not found' })
  findOne(@Param('id') id: string) {
    return this.resultService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a result by ID' })
  @ApiParam({ name: 'id', description: 'ID of the result', type: Number })
  @ApiResponse({ status: 200, description: 'Result updated successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiResponse({ status: 404, description: 'Result not found' })
  @ApiBody({ type: UpdateResultDto })
  update(@Param('id') id: string, @Body() updateResultDto: UpdateResultDto) {
    return this.resultService.update(+id, updateResultDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a result by ID' })
  @ApiParam({ name: 'id', description: 'ID of the result', type: Number })
  @ApiResponse({ status: 200, description: 'Result deleted successfully' })
  @ApiResponse({ status: 404, description: 'Result not found' })
  remove(@Param('id') id: string) {
    return this.resultService.remove(+id);
  }
}

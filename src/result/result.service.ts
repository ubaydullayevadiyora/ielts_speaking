import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Result } from './entities/result.entity';

@Injectable()
export class ResultService {
  constructor(
    @InjectRepository(Result)
    private readonly resultRepo: Repository<Result>,
  ) {}

  async findAll(): Promise<Result[]> {
    return await this.resultRepo.find();
  }

  async findOne(id: number): Promise<Result> {
    const result = await this.resultRepo.findOne({ where: { id } });
    if (!result) {
      throw new NotFoundException(`Result with ID ${id} not found`);
    }
    return result;
  }

  async create(data: Partial<Result>): Promise<Result> {
    const result = this.resultRepo.create(data);
    return await this.resultRepo.save(result);
  }

  async update(id: number, data: Partial<Result>): Promise<Result> {
    const result = await this.findOne(id);
    Object.assign(result, data);
    return await this.resultRepo.save(result);
  }

  async remove(id: number): Promise<void> {
    const result = await this.findOne(id);
    await this.resultRepo.remove(result);
  }
}

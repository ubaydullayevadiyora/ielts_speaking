import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Answer } from './entities/answer.entity';
import { AiService } from '../ai/ai.service';
import { Question } from '../question/entities/question.entity';

@Injectable()
export class AnswerService {
  constructor(
    @InjectRepository(Answer)
    private readonly answerRepo: Repository<Answer>,
    @InjectRepository(Question)
    private readonly questionRepo: Repository<Question>,
    private readonly aiService: AiService,
  ) {}

  async findAll(): Promise<Answer[]> {
    return this.answerRepo.find();
  }

  async findOne(id: number): Promise<Answer> {
    const answer = await this.answerRepo.findOne({ where: { id } });
    if (!answer) {
      throw new NotFoundException(`Answer with ID ${id} not found`);
    }
    return answer;
  }

  async create(data: {
    questionId: number;
    text: string;
    audioUrl?: string;
  }): Promise<Answer> {
    const question = await this.questionRepo.findOne({
      where: { id: data.questionId },
    });
    if (!question)
      throw new NotFoundException(
        `Question with ID ${data.questionId} not found`,
      );

    const answer = this.answerRepo.create({
      question,
      audioUrl: data.audioUrl,
    });
    return this.answerRepo.save(answer);
  }

  async update(
    id: number,
    data: Partial<{
      text: string;
      audioUrl: string;
      score: number;
      feedback: string;
    }>,
  ): Promise<Answer> {
    const answer = await this.findOne(id);
    Object.assign(answer, data);
    return this.answerRepo.save(answer);
  }

  async remove(id: number): Promise<void> {
    const answer = await this.findOne(id);
    await this.answerRepo.remove(answer);
  }

  async evaluate(id: number): Promise<Answer> {
    const answer = await this.findOne(id);
    if (!answer.audioUrl) {
      throw new Error('No audioUrl found for this answer');
    }
    const aiResult = await this.aiService.evaluate(answer.audioUrl);
    answer.score = aiResult.score ?? null;
    answer.feedback = aiResult.feedback ?? null;
    return this.answerRepo.save(answer);
  }

  async saveAudio(questionId: number, audioPath: string) {
    const question = await this.questionRepo.findOne({
      where: { id: questionId },
    });
    if (!question) throw new Error('Question not found');

    const answer = this.answerRepo.create({ question, audioUrl: audioPath });
    await this.answerRepo.save(answer);

    // AI evaluation
    const aiResult = await this.aiService.evaluate(audioPath);
    answer.score = aiResult.score;
    answer.feedback = aiResult.feedback;
    await this.answerRepo.save(answer);

    return answer;
  }
}

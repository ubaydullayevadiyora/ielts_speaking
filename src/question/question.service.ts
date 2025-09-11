import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AiService } from '../ai/ai.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Question } from './entities/question.entity';
import { PartTypeEnum } from '../common/enums/enums';

@Injectable()
export class QuestionsService {
  constructor(
    private aiService: AiService,
    @InjectRepository(Question)
    private questionRepo: Repository<Question>,
  ) {}

  private mapAiResponseToArray(aiResponse: any): string[] {
    //
    if (Array.isArray(aiResponse)) return aiResponse;
    return aiResponse.questions ?? aiResponse.prediction ?? [];
  }

  async generatePart1() {
    try {
      const aiResponse = await this.aiService.generatePart1();
      const questionsArray = this.mapAiResponseToArray(aiResponse);

      const questions = questionsArray.map((qText) =>
        this.questionRepo.create({ text: qText, part: PartTypeEnum.PART1 }),
      );
      await this.questionRepo.save(questions);

      return { part: 'part1', questions };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async generatePart2() {
    try {
      const aiResponse = await this.aiService.generatePart2();
      // console.log('AI Response Part2:', aiResponse);

      // cue card textni olish
      const cueText = aiResponse.question ?? '';

      // DB ga saqlash
      const cueCard = this.questionRepo.create({
        text: cueText,
        part: PartTypeEnum.PART2,
      });
      await this.questionRepo.save(cueCard);

      // API response
      return { part: 'part2', cueCard };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async generatePart3() {
    try {
      const aiResponse = await this.aiService.generatePart3();
      const questionsArray = this.mapAiResponseToArray(aiResponse);

      const questions = questionsArray.map((qText) =>
        this.questionRepo.create({ text: qText, part: PartTypeEnum.PART3 }),
      );
      await this.questionRepo.save(questions);

      return { part: 'part3', questions };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
}

import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AiService } from '../ai/ai.service';

@Injectable()
export class QuestionsService {
  constructor(private aiService: AiService) {}

  async generatePart1() {
    try {
      const aiResponse = await this.aiService.generatePart1();
      return { part: 'part1', questions: aiResponse };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async generatePart2() {
    try {
      const aiResponse = await this.aiService.generatePart2();
      return { part: 'part2', questions: aiResponse };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  async generatePart3() {
    try {
      const aiResponse = await this.aiService.generatePart3();
      return { part: 'part3', questions: aiResponse };
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
}

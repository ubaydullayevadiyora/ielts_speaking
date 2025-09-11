import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { AiService } from '../ai/ai.service';
import { Answer } from '../answer/entities/answer.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class EvaluationService {
  constructor(
    private aiService: AiService,
    @InjectRepository(Answer)
    private answerRepo: Repository<Answer>,
  ) {}

  // Foydalanuvchi javoblarini AI ga yuborib, score va feedback DB ga saqlash
  async evaluate(answers: Answer[]) {
    // DBdagi savollarni tayyorlaymiz
    const questions = answers.map((a) => ({
      id: a.question.id,
      part: a.question.part,
      text: a.question.text,
    }));

    // AIga yuboriladigan payload
    const payload = {
      questions,
      answers: answers.map((a) => ({
        questionId: a.question.id,
        text: a.text,
        audioUrl: a.audioUrl,
      })),
    };

    try {
      // Assuming you want to evaluate each answer's audioUrl individually
      const aiResult: { questionId: number; score: any; feedback: any }[] = [];
      for (const answer of answers) {
        const result = await this.aiService.evaluate(answer.audioUrl);
        aiResult.push({
          questionId: answer.question.id,
          score: result.score,
          feedback: result.feedback,
        });
      }

      // AI javobini DBga saqlash
      for (const res of aiResult) {
        const ans = answers.find((a) => a.question.id === res.questionId);
        if (ans) {
          ans.score = res.score;
          ans.feedback = res.feedback;
          await this.answerRepo.save(ans);
        }
      }

      return aiResult;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  // Part1+2+3 bandlarini aggregate qilib final natija
  async aggregateResults(results: any) {
    try {
      const finalResult = await this.aiService.aggregateResults(results);
      return finalResult;
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }
}

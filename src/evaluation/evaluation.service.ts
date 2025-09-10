import { Injectable } from '@nestjs/common';
import { Answer } from '../answer/entities/answer.entity';
import { Result } from '../result/entities/result.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { PartType } from '../question/entities/question.entity';

@Injectable()
export class EvaluationService {
  constructor(
    @InjectRepository(Answer)
    private answerRepo: Repository<Answer>,
    @InjectRepository(Result)
    private resultRepo: Repository<Result>,
  ) {}

  async evaluate(answers: Answer[]) {
    // Example: AI scoring logic
    const scored = answers.map((a) => {
      a.score = Math.floor(Math.random() * 9); // random score for demo
      a.feedback = 'Good answer';
      return a;
    });
    await this.answerRepo.save(scored);
    return scored;
  }

  async aggregateResults() {
    const part1Answers = await this.answerRepo.find({
      where: { question: { part: PartType.PART1 } },
    });

    const part2Answers = await this.answerRepo.find({
      where: { question: { part: PartType.PART2 } },
    });

    const part3Answers = await this.answerRepo.find({
      where: { question: { part: PartType.PART3 } },
    });

    const avg = (arr) =>
      arr.reduce((sum, a) => sum + (a.score || 0), 0) / arr.length || 0;

    const result = this.resultRepo.create({
      part1Score: avg(part1Answers),
      part2Score: avg(part2Answers),
      part3Score: avg(part3Answers),
      finalBand:
        (avg(part1Answers) + avg(part2Answers) + avg(part3Answers)) / 3,
    });
    await this.resultRepo.save(result);
    return result;
  }
}

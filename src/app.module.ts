import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { QuestionsModule } from './question/question.module';
import { EvaluationModule } from './evaluation/evaluation.module';
import { Question } from './question/entities/question.entity';
import { Answer } from './answer/entities/answer.entity';
import { Result } from './result/entities/result.entity';
import { Evaluation } from './evaluation/entities/evaluation.entity';
import { ResultModule } from './result/result.module';
import { AnswerModule } from './answer/answer.module';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // .env global
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [Question, Answer, Result, Evaluation],
        synchronize: true,
      }),
    }),
    AiModule,
    QuestionsModule,
    EvaluationModule,
    AnswerModule,
    ResultModule,
  ],
})
export class AppModule {}

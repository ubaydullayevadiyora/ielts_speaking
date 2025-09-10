import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Question } from '../../question/entities/question.entity';

@Entity()
export class Answer {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Question, { eager: true })
  question: Question;

  @Column()
  text: string;

  @Column({ nullable: true })
  audioUrl: string;

  @Column({ type: 'float', nullable: true })
  score: number;

  @Column({ nullable: true })
  feedback: string;
}

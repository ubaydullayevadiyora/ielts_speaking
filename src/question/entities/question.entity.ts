import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

export enum PartType {
  PART1 = 'part1',
  PART2 = 'part2',
  PART3 = 'part3',
}

@Entity()
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: PartType })
  part: PartType;

  @Column()
  text: string;
}

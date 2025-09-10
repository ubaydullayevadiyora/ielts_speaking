import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Result {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'float' })
  part1Score: number;

  @Column({ type: 'float' })
  part2Score: number;

  @Column({ type: 'float' })
  part3Score: number;

  @Column({ type: 'float' })
  finalBand: number;
}

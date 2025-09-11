import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { PartTypeEnum } from '../../common/enums/enums';

@Entity()
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: PartTypeEnum })
  part: PartTypeEnum;

  @Column()
  text: string;
}

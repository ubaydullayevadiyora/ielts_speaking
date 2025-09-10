import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PartTypeEnum } from '../../common/enums/enums';

export class CreateQuestionDto {
  @ApiProperty({
    description: 'Part type of the question',
    enum: PartTypeEnum,
    example: PartTypeEnum.PART1,
  })
  @IsEnum(PartTypeEnum, { message: 'part must be part1, part2, or part3' })
  part: PartTypeEnum;
}

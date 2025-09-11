import { IsNumber, IsOptional, IsString } from "class-validator";

export class CreateAnswerDto {
  @IsNumber()
  questionId: number;

  @IsOptional()
  @IsString()
  audioUrl: string;
}

import { IsNumber, IsOptional, IsString } from "class-validator";

export class CreateAnswerDto {
  @IsNumber()
  questionId: number;

  @IsString()
  text: string;

  @IsOptional()
  @IsString()
  audioUrl?: string;
}

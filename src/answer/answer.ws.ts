import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { AnswerService } from './answer.service';
import * as fs from 'fs';
import * as path from 'path';

interface AudioChunkDto {
  questionId: number;
  chunk: string; // base64 audio
}

@WebSocketGateway({ cors: true })
export class AnswerGateway {
  private buffers = new Map<number, Buffer[]>(); // questionId -> chunks

  constructor(private answerService: AnswerService) {}

  @SubscribeMessage('audio-chunk')
  handleChunk(@MessageBody() data: AudioChunkDto) {
    const buf = Buffer.from(data.chunk, 'base64');
    if (!this.buffers.has(data.questionId))
      this.buffers.set(data.questionId, []);
    this.buffers.get(data.questionId)!.push(buf);
  }

  @SubscribeMessage('audio-finish')
  async handleFinish(@MessageBody() data: { questionId: number }) {
    const chunks = this.buffers.get(data.questionId) || [];
    const audioBuffer = Buffer.concat(chunks);

    // serverda saqlash
    const fileName = `answer-${data.questionId}-${Date.now()}.webm`;
    const filePath = path.join(__dirname, '../../uploads', fileName);
    fs.writeFileSync(filePath, audioBuffer);

    // DB ga saqlash + AI evaluation
    const answer = await this.answerService.saveAudio(
      data.questionId,
      filePath,
    );

    this.buffers.delete(data.questionId);

    return answer; // score + feedback
  }
}

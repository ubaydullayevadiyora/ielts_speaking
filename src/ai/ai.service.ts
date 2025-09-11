import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class AiService {
  private AI_URL: string | undefined;

  constructor(private configService: ConfigService) {
    this.AI_URL = this.configService.get<string>('AI_URL');
  }

  async generatePart1(): Promise<any> {
    const res = await axios.get(`${this.AI_URL}/generate-part1`);
    return res.data;
  }

  async generatePart2(): Promise<any> {
    const res = await axios.get(`${this.AI_URL}/generate-part2`);
    return res.data;
  }

  async generatePart3(): Promise<any> {
    const res = await axios.get(`${this.AI_URL}/generate-part3`);
    return res.data;
  }

  async evaluate(audioPath: string) {
    // AI endpoint POST
    const response = await axios.post(`${this.AI_URL}/evaluate`, { audioPath });
    return response.data; // { score, feedback }
  }

  async aggregateResults(payload: any): Promise<any> {
    const res = await axios.post(`${this.AI_URL}/aggregate-results`, payload);
    return res.data;
  }
}

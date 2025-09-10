import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class AiService {
  AI_URL: string | undefined;

  constructor(private configService: ConfigService) {
    this.AI_URL = this.configService.get<string>('AI_URL');
  }

  async generatePart1(): Promise<any> {
    try {
      const response = await axios.post(`${this.AI_URL}/generate-part1`);
      return response.data;
    } catch (error) {
      console.error(
        'AI request error (part1):',
        error.response?.data || error.message,
      );
      throw new Error('Failed to fetch AI response for Part1');
    }
  }

  async generatePart2(): Promise<any> {
    try {
      const response = await axios.post(`${this.AI_URL}/generate-part2`);
      return response.data;
    } catch (error) {
      console.error(
        'AI request error (part2):',
        error.response?.data || error.message,
      );
      throw new Error('Failed to fetch AI response for Part2');
    }
  }

  async generatePart3(): Promise<any> {
    try {
      const response = await axios.post(`${this.AI_URL}/generate-part3`);
      return response.data;
    } catch (error) {
      console.error(
        'AI request error (part3):',
        error.response?.data || error.message,
      );
      throw new Error('Failed to fetch AI response for Part3');
    }
  }
}

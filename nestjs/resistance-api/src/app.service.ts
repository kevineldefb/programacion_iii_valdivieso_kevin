import { Injectable } from '@nestjs/common';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Kevin Valdivieso!';
  }

  getHealth(): any {
    return {
      service: 'resistance-api',
      autor: 'Kevin Valdivieso',
      version: '0.0.1'
    };
  }
}

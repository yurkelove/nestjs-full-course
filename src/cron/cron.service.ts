import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression, Interval, Timeout } from '@nestjs/schedule';

@Injectable()
export class CronService {
  private readonly logger = new Logger(CronService.name);
  @Cron(CronExpression.EVERY_30_SECONDS)
  handleCron() {
    console.log('CRON task run all 30 seconds');
    this.logger.log('CRON task run all 30 seconds');
  }

  @Interval(1000)
  handleInterval() {
    console.log('Interval task run all 10 seconds');
    this.logger.log('Interval task run all 10 seconds');
  }

  @Timeout(5000)
  handleTimeout() {
    console.log('Timeout task run all 5 seconds');
    this.logger.log('Timeout task run all 5 seconds');
  }
}

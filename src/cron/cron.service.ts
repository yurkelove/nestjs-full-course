import { Injectable } from '@nestjs/common';
import { Cron, CronExpression, Interval, Timeout } from '@nestjs/schedule';

@Injectable()
export class CronService {
  //   @Cron(CronExpression.EVERY_30_SECONDS)
  handleCron() {
    console.log('CRON task run all 30 seconds');
  }

  //   @Interval(1000)
  handleInterval() {
    console.log('Interval task run all 10 seconds');
  }

  //   @Timeout(5000)
  handleTimeout() {
    console.log('Timeout task run all 5 seconds');
  }
}

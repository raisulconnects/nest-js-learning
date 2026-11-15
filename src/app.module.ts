import { Module } from '@nestjs/common';
import { TicketModule } from './ticket/ticket.module.js';

@Module({
  imports: [TicketModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

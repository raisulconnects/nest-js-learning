import { Module } from '@nestjs/common';
import { TicketModule } from './ticket/ticket.module.js';
import { UserModule } from './user/user.module.js';

@Module({
  imports: [TicketModule, UserModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

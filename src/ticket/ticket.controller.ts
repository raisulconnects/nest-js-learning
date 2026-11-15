import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { TicketService } from './ticket.service.js';

@Controller('ticket')
export class TicketController {
  constructor(private readonly ticketService: TicketService) {}

  @Get()
  ticketServiceHealth() {
    return this.ticketService.ticketServiceHealth();
  }

  // Query Usage
  @Get('category')
  ticketCategory(@Query('transport') transport: string) {
    return this.ticketService.ticketCategory(transport);
  }

  // Param Usage
  @Get(':ticket')
  tickerValidChecker(@Param('ticket') ticket: number) {
    return this.ticketService.ticketValidChecker(ticket);
  }

  @Post()
  //@Body('payload') is equivalent to reading req.body.payload so if you want whole body, put nothing inside there
  ticketBooking(@Body() payload: any): string {
    // console.log(payload);
    return this.ticketService.ticketBooking(payload.class);
  }
}

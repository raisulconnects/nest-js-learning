import { Injectable } from '@nestjs/common';

@Injectable()
export class TicketService {

  ticketServiceHealth(): string {
    const time = Date.now();
    return 'Ticker Service is up and running...';
  }

  ticketValidChecker(ticketId: number): string{
    const valid = ticketId % 2 == 0 ? "Valid" : "Invalid";
    return `The Ticket is ${valid}`;
  }

  ticketCategory(transport : string) :string{
    return `Your transport medium is available: ${transport}`;
  }

  ticketBooking(rideClass: string) :string{
    return `Your ${rideClass || 'Business Class(Default)'} ride has been booked!`;
  }
}

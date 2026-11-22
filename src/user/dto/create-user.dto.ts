import {
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

// The Reason we are using class here because after compile time, types and interfaces are removed but classes survives compile time so that's why classes.

export class createUserDto {
  // We Gonna Assign ID By ourselves, so no need to take it!
  //   @IsNumber()
  //   id: number;

  @IsString({ message: 'Has to be a string!' })
  @MinLength(3, { message: 'Has to be at least 3 Character.' })
  name: string;

  @IsString({ message: 'Has to be a string!' })
  @MinLength(3, { message: 'Has to be at least 3 Character.' })
  role: string;

  @IsOptional()
  @IsString()
  @MinLength(4)
  @MaxLength(20)
  message: string;
}

import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { UserService } from './user.service.js';
import type { user } from './Types/user.interface.js';
import { createUserDto } from './dto/create-user.dto.js';
import { UpdateUserDTO } from './dto/update-user.dto.js';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAllUsers(): user[] {
    return this.userService.getAllUsers();
  }

  @Get(':id')
  getUserWitById(@Param('id', ParseIntPipe) id: number): user {
    return this.userService.getUserWitById(id);
  }

  @Post()
  createNewUser(@Body() data: createUserDto) {
    // console.log(data);
        console.log("Inside the Service: createNewUser",data);
    return this.userService.createNewUser(data);
  }

  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.deleteUser(id);
  }

  @Patch(':id')
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateUserDTO,
  ) {
    return this.userService.updateUser(id, data);
  }
}

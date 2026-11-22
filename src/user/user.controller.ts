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

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAllUsers() {
    return this.userService.getAllUsers();
  }

  @Get(':id')
  getUserWitById(@Param('id', ParseIntPipe) id: number) {
    return this.userService.getUserWitById(id);
  }

  @Post()
  createNewUser(@Body() data: user) {
    // console.log(data);
    return this.userService.createNewUser(data);
  }

  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    return this.userService.deleteUser(id);
  }

  @Patch(':id')
  updateUser(@Param('id', ParseIntPipe) id: number, @Body() data: user) {
    return this.userService.updateUser(id, data);
  }
}

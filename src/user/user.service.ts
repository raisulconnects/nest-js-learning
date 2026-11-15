import { Injectable, NotFoundException } from '@nestjs/common';
import type { user } from './Types/user.interface.js';

@Injectable()
export class UserService {
  private users: user[] = [
    {
      id: 1,
      name: 'Raisul',
      role: 'Software Engineer',
    },
    {
      id: 2,
      name: 'Elon Mask',
      role: 'CEO',
    },
    {
      id: 3,
      name: 'Mr Beast',
      role: 'Youtuber',
    },
  ];

  getAllUsers() {
    return this.users;
  }

  getUserWitById(id: number) {
    // console.log('From getUserWitById - ID is: ', id)

    const res = this.users.find((user) => user.id === id);
    // console.log(res)

    if (!res) {
      throw new NotFoundException('User with that id not found');
    }

    return res;
  }

  createNewUser(data: user) {
    // console.log("Inside the Service: createNewUser",data);
    this.users.push({
      ...data,
      id: this.idFinder(),
    });
    return 'Data Created';
  }

  deleteUser(id: number) {
    const findId = this.users.find((user) => user.id === id);

    if (!findId) {
      throw new NotFoundException('This user was not found');
    }

    const newArr = this.users.filter((user) => user.id !== id);

    this.users = newArr;
    return 'User Deleted!';
  }

  private idFinder() {
    const lenght = Math.max(...this.users.map((user) => user.id)) + 1;

    // const length = this.users.length + 1;
    return lenght;
  }
}

import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: { name: string; email: string }) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: { name?: string; email?: string },
  ) {
    return this.usersService.update(id, updateUserDto);
  }

  @Post(':id/favorites/:postId')
  addFavorite(
    @Param('id', ParseIntPipe) userId: number,
    @Param('postId', ParseIntPipe) postId: number,
  ) {
    return this.usersService.addFavorite(userId, postId);
  }

  @Get(':id/favorites')
  getFavorites(@Param('id', ParseIntPipe) userId: number) {
    return this.usersService.getFavorites(userId);
  }
}


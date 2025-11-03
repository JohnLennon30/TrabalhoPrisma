import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  create(
    @Body() createPostDto: { title: string; content: string; authorId: number },
  ) {
    return this.postsService.create(createPostDto);
  }

  @Get()
  findAll(
    @Query('authorId') authorId?: string,
    @Query('date') date?: string,
  ) {
    return this.postsService.findAll(
      authorId ? Number(authorId) : undefined,
      date,
    );
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePostDto: { title?: string; content?: string },
  ) {
    return this.postsService.update(id, updatePostDto);
  }
}


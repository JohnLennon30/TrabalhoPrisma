import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { title: string; content: string; authorId: number }) {
    // Verifica se o autor existe
    const author = await this.prisma.author.findUnique({
      where: { id: data.authorId },
    });

    if (!author) {
      throw new NotFoundException(`Autor com ID ${data.authorId} não encontrado`);
    }

    return this.prisma.post.create({
      data,
      include: {
        author: {
          include: {
            user: true,
          },
        },
      },
    });
  }

  async findAll(authorId?: number, date?: string) {
    const where: any = {};

    if (authorId) {
      where.authorId = Number(authorId);
    }

    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);

      where.publishedAt = {
        gte: startDate,
        lte: endDate,
      };
    }

    return this.prisma.post.findMany({
      where,
      include: {
        author: {
          include: {
            user: true,
          },
        },
      },
      orderBy: {
        publishedAt: 'desc',
      },
    });
  }

  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({
      where: { id },
      include: {
        author: {
          include: {
            user: true,
          },
        },
      },
    });

    if (!post) {
      throw new NotFoundException(`Post com ID ${id} não encontrado`);
    }

    return post;
  }

  async update(
    id: number,
    data: { title?: string; content?: string },
  ) {
    try {
      return await this.prisma.post.update({
        where: { id },
        data,
        include: {
          author: {
            include: {
              user: true,
            },
          },
        },
      });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Post com ID ${id} não encontrado`);
      }
      throw error;
    }
  }
}


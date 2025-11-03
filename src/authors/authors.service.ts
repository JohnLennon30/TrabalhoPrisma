import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AuthorsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { bio?: string; userId: number }) {
    // Verifica se o usuário existe
    const user = await this.prisma.user.findUnique({
      where: { id: data.userId },
    });

    if (!user) {
      throw new NotFoundException(`Usuário com ID ${data.userId} não encontrado`);
    }

    // Verifica se o usuário já é um autor
    const existingAuthor = await this.prisma.author.findUnique({
      where: { userId: data.userId },
    });

    if (existingAuthor) {
      throw new ConflictException('Usuário já é um autor');
    }

    return this.prisma.author.create({
      data,
      include: {
        user: true,
      },
    });
  }

  async findAll() {
    return this.prisma.author.findMany({
      include: {
        user: true,
        posts: true,
      },
    });
  }

  async findOne(id: number) {
    const author = await this.prisma.author.findUnique({
      where: { id },
      include: {
        user: true,
        posts: true,
      },
    });

    if (!author) {
      throw new NotFoundException(`Autor com ID ${id} não encontrado`);
    }

    return author;
  }

  async update(id: number, data: { bio?: string }) {
    try {
      return await this.prisma.author.update({
        where: { id },
        data,
        include: {
          user: true,
        },
      });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Autor com ID ${id} não encontrado`);
      }
      throw error;
    }
  }
}


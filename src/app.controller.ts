import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return {
      message: '🚀 API de Blog - NestJS + Prisma + SQLite',
      version: '1.0.0',
      endpoints: {
        users: {
          'POST /users': 'Criar usuário',
          'GET /users': 'Listar usuários',
          'PUT /users/:id': 'Atualizar usuário',
          'POST /users/:id/favorites/:postId': 'Favoritar post',
          'GET /users/:id/favorites': 'Listar favoritos',
        },
        authors: {
          'POST /authors': 'Criar autor',
          'GET /authors': 'Listar autores',
          'PUT /authors/:id': 'Atualizar autor',
        },
        posts: {
          'POST /posts': 'Criar post',
          'GET /posts': 'Listar posts',
          'PUT /posts/:id': 'Atualizar post',
          'GET /posts?authorId=1': 'Filtrar por autor',
          'GET /posts?date=2025-01-27': 'Filtrar por data',
          'GET /posts?authorId=1&date=2025-01-27': 'Filtro combinado',
        },
      },
    };
  }
}


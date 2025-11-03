# 🚀 API de Blog com NestJS + Prisma + SQLite

API RESTful desenvolvida com NestJS, Prisma ORM e SQLite para gerenciar usuários, autores, posts e favoritos.

## 📋 Funcionalidades

### 👥 Usuários
- ✅ POST `/users` - Criar usuário
- ✅ GET `/users` - Listar todos os usuários
- ✅ PUT `/users/:id` - Atualizar usuário
- ✅ POST `/users/:id/favorites/:postId` - Favoritar post
- ✅ GET `/users/:id/favorites` - Listar favoritos do usuário

### ✍️ Autores
- ✅ POST `/authors` - Criar autor vinculado a um usuário
- ✅ GET `/authors` - Listar todos os autores
- ✅ PUT `/authors/:id` - Atualizar autor

### 📝 Posts
- ✅ POST `/posts` - Criar post
- ✅ GET `/posts` - Listar todos os posts
- ✅ PUT `/posts/:id` - Atualizar post
- ✅ GET `/posts?authorId=1` - Filtrar por autor
- ✅ GET `/posts?date=2025-10-27` - Filtrar por data
- ✅ GET `/posts?authorId=1&date=2025-10-27` - Filtro combinado

## 🛠️ Tecnologias

- **NestJS** - Framework Node.js
- **Prisma ORM** - ORM para banco de dados
- **SQLite** - Banco de dados
- **TypeScript** - Linguagem de programação

## 📦 Instalação

1. Instale as dependências:
```bash
npm install
```

2. Gere o cliente Prisma:
```bash
npx prisma generate
```

3. Execute as migrações:
```bash
npx prisma migrate dev --name init
```

4. Inicie o servidor:
```bash
npm run start:dev
```

A API estará disponível em `http://localhost:3000`

## 📚 Estrutura do Projeto

```
src/
├── prisma/
│   ├── prisma.service.ts
│   └── prisma.module.ts
├── users/
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── authors/
│   ├── authors.controller.ts
│   ├── authors.service.ts
│   └── authors.module.ts
├── posts/
│   ├── posts.controller.ts
│   ├── posts.service.ts
│   └── posts.module.ts
├── app.module.ts
└── main.ts
```

## 🧪 Exemplos de Uso

### Criar Usuário
```bash
POST http://localhost:3000/users
{
  "name": "João Silva",
  "email": "joao@example.com"
}
```

### Criar Autor
```bash
POST http://localhost:3000/authors
{
  "userId": 1,
  "bio": "Autor de tecnologia"
}
```

### Criar Post
```bash
POST http://localhost:3000/posts
{
  "title": "Meu Primeiro Post",
  "content": "Conteúdo do post...",
  "authorId": 1
}
```

### Favoritar Post
```bash
POST http://localhost:3000/users/1/favorites/1
```

### Filtrar Posts
```bash
# Por autor
GET http://localhost:3000/posts?authorId=1

# Por data
GET http://localhost:3000/posts?date=2025-10-27

# Combinado
GET http://localhost:3000/posts?authorId=1&date=2025-10-27
```

## 📊 Modelagem do Banco

- **User**: Usuários do sistema
- **Author**: Autores vinculados a usuários
- **Post**: Posts criados por autores
- **Favorite**: Relação N:N entre usuários e posts favoritados

## 🎯 Próximos Passos

- [ ] Adicionar validação com class-validator
- [ ] Implementar tratamento de erros global
- [ ] Adicionar documentação com Swagger
- [ ] Implementar testes unitários e E2E


# 📚 API de Gerenciamento de Biblioteca

API RESTful para gerenciamento de livros em uma biblioteca, desenvolvida com TypeScript, Node.js, Express.js e TypeORM.

## 🎯 Objetivo

Implementar operações CRUD (Create, Read, Update, Delete) para a entidade Livro, utilizando arquitetura em camadas (Controller/Repository) e boas práticas de desenvolvimento.

## 👤 Desenvolvido por

**Roberta**  
Disciplina: Eletiva 01 – Arquitetura e Desenvolvimento Back-end  
Professor: Danilo Farias

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **TypeScript** - Superset JavaScript com tipagem estática
- **Express.js** - Framework web minimalista
- **TypeORM** - ORM para TypeScript e JavaScript
- **SQLite** - Banco de dados relacional leve

## 📋 Entidade Livro

```typescript
{
  id: number;              // Identificador único (gerado automaticamente)
  titulo: string;          // Título do livro
  autor: string;           // Nome do autor principal
  isbn: string;            // Número ISBN (único)
  anoPublicacao: number;   // Ano de publicação
  disponivel: boolean;     // Status de disponibilidade
}
```

## 🏗️ Arquitetura

O projeto segue uma arquitetura em camadas:

```
src/
├── entities/           # Entidades do TypeORM
│   └── Livro.ts
├── repositories/       # Camada de acesso a dados
│   └── LivroRepository.ts
├── controllers/        # Controladores com lógica de negócio
│   └── LivroController.ts
├── config/            # Configurações
│   └── database.ts
└── index.ts           # Arquivo principal
```

### Responsabilidades das Camadas

**Controller (LivroController.ts)**
- Recebe requisições HTTP
- Implementa lógica de negócio e validações
- Chama o Repository para persistência
- Retorna respostas HTTP apropriadas

**Repository (LivroRepository.ts)**
- Gerencia comunicação com o banco de dados
- Implementa operações CRUD usando TypeORM
- Abstrai detalhes de persistência

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Passo a Passo

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd biblioteca-api
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute em modo de desenvolvimento**
```bash
npm run dev
```

4. **Build para produção**
```bash
npm run build
npm start
```

A API estará disponível em: `http://localhost:3000`

## 📡 Endpoints da API

### Base URL
```
http://localhost:3000/api
```

### 1. Criar Livro
**POST** `/livros`

Cadastra um novo livro no sistema.

**Body (JSON):**
```json
{
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": true
}
```

**Resposta de Sucesso (201):**
```json
{
  "mensagem": "Livro cadastrado com sucesso",
  "livro": {
    "id": 1,
    "titulo": "Clean Code",
    "autor": "Robert C. Martin",
    "isbn": "978-0132350884",
    "anoPublicacao": 2008,
    "disponivel": true
  }
}
```

**Validações:**
- Todos os campos obrigatórios devem ser preenchidos
- ISBN deve ter formato válido (10-17 caracteres)
- Ano de publicação entre 1000 e ano atual
- ISBN único no sistema

---

### 2. Listar Todos os Livros
**GET** `/livros`

Retorna a lista completa de livros cadastrados.

**Resposta de Sucesso (200):**
```json
{
  "total": 2,
  "livros": [
    {
      "id": 1,
      "titulo": "Clean Code",
      "autor": "Robert C. Martin",
      "isbn": "978-0132350884",
      "anoPublicacao": 2008,
      "disponivel": true
    },
    {
      "id": 2,
      "titulo": "Design Patterns",
      "autor": "Gang of Four",
      "isbn": "978-0201633610",
      "anoPublicacao": 1994,
      "disponivel": false
    }
  ]
}
```

---

### 3. Buscar Livro por ID
**GET** `/livros/:id`

Retorna os detalhes de um livro específico.

**Exemplo:** `GET /livros/1`

**Resposta de Sucesso (200):**
```json
{
  "id": 1,
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": true
}
```

**Resposta de Erro (404):**
```json
{
  "erro": "Livro não encontrado"
}
```

---

### 4. Atualizar Livro (Completo)
**PUT** `/livros/:id`

Atualiza todas as informações de um livro. Todos os campos são obrigatórios.

**Body (JSON):**
```json
{
  "titulo": "Clean Code - Edição Revisada",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": false
}
```

**Resposta de Sucesso (200):**
```json
{
  "mensagem": "Livro atualizado com sucesso",
  "livro": {
    "id": 1,
    "titulo": "Clean Code - Edição Revisada",
    "autor": "Robert C. Martin",
    "isbn": "978-0132350884",
    "anoPublicacao": 2008,
    "disponivel": false
  }
}
```

---

### 5. Atualizar Livro (Parcial)
**PATCH** `/livros/:id`

Atualiza apenas os campos fornecidos.

**Body (JSON):**
```json
{
  "disponivel": false
}
```

**Resposta de Sucesso (200):**
```json
{
  "mensagem": "Livro atualizado com sucesso",
  "livro": {
    "id": 1,
    "titulo": "Clean Code",
    "autor": "Robert C. Martin",
    "isbn": "978-0132350884",
    "anoPublicacao": 2008,
    "disponivel": false
  }
}
```

---

### 6. Excluir Livro
**DELETE** `/livros/:id`

Remove um livro do sistema.

**Exemplo:** `DELETE /livros/1`

**Resposta de Sucesso (200):**
```json
{
  "mensagem": "Livro excluído com sucesso",
  "livro_excluido": {
    "id": 1,
    "titulo": "Clean Code",
    "autor": "Robert C. Martin",
    "isbn": "978-0132350884",
    "anoPublicacao": 2008,
    "disponivel": true
  }
}
```

---

## 🧪 Testando a API

### Usando cURL

**Criar um livro:**
```bash
curl -X POST http://localhost:3000/api/livros \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Clean Code",
    "autor": "Robert C. Martin",
    "isbn": "978-0132350884",
    "anoPublicacao": 2008,
    "disponivel": true
  }'
```

**Listar todos os livros:**
```bash
curl http://localhost:3000/api/livros
```

**Buscar livro por ID:**
```bash
curl http://localhost:3000/api/livros/1
```

**Atualizar livro:**
```bash
curl -X PUT http://localhost:3000/api/livros/1 \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Clean Code - Updated",
    "autor": "Robert C. Martin",
    "isbn": "978-0132350884",
    "anoPublicacao": 2008,
    "disponivel": false
  }'
```

**Atualizar parcialmente:**
```bash
curl -X PATCH http://localhost:3000/api/livros/1 \
  -H "Content-Type: application/json" \
  -d '{"disponivel": false}'
```

**Excluir livro:**
```bash
curl -X DELETE http://localhost:3000/api/livros/1
```

### Usando Postman ou Insomnia

Importe as requisições acima ou use a interface gráfica para testar cada endpoint.

## ✅ Validações Implementadas

### Criação e Atualização de Livros

1. **Campos Obrigatórios**
   - Título, autor, ISBN e ano de publicação são obrigatórios

2. **Validação de ISBN**
   - Deve conter entre 10 e 17 caracteres
   - Apenas números e hífens permitidos
   - Deve ser único no sistema

3. **Validação de Ano de Publicação**
   - Deve estar entre 1000 e o ano atual
   - Impede datas futuras

4. **Disponibilidade**
   - Valor padrão: `true`
   - Aceita apenas valores booleanos

## 🔧 Scripts Disponíveis

```json
{
  "dev": "Executa em modo desenvolvimento com hot reload",
  "build": "Compila TypeScript para JavaScript",
  "start": "Executa a aplicação compilada"
}
```

## 📦 Dependências Principais

```json
{
  "express": "^4.18.2",
  "typeorm": "^0.3.17",
  "reflect-metadata": "^0.1.13",
  "sqlite3": "^5.1.6",
  "typescript": "^5.1.6"
}
```

## 🎨 Boas Práticas Aplicadas

✅ **Separação de Responsabilidades** - Controller/Repository pattern  
✅ **Tipagem Forte** - TypeScript em todo o código  
✅ **Validações Robustas** - Verificações de negócio no Controller  
✅ **Tratamento de Erros** - Respostas HTTP apropriadas  
✅ **Código Limpo** - Nomenclatura clara e comentários JSDoc  
✅ **POO** - Classes e métodos bem estruturados  
✅ **REST** - Endpoints seguindo convenções RESTful  

## 📝 Código de Status HTTP

- **200 OK** - Requisição bem-sucedida
- **201 Created** - Recurso criado com sucesso
- **400 Bad Request** - Dados inválidos ou incompletos
- **404 Not Found** - Recurso não encontrado
- **409 Conflict** - Conflito (ex: ISBN duplicado)
- **500 Internal Server Error** - Erro interno do servidor

## 🎓 Conceitos Aplicados

- **CRUD Completo** - Create, Read, Update, Delete
- **REST API** - Arquitetura REST
- **ORM** - TypeORM para abstração do banco de dados
- **Programação Orientada a Objetos** - Classes, encapsulamento
- **Arquitetura em Camadas** - Separação de responsabilidades
- **Validação de Dados** - Business rules no Controller
- **Tratamento de Exceções** - Try/catch e respostas apropriadas

## 📄 Licença

MIT

## 📞 Contato

Para dúvidas ou sugestões sobre este projeto acadêmico, entre em contato através do GitHub.

---

**Desenvolvido como exercício individual para a disciplina de Arquitetura e Desenvolvimento Back-end** 🚀

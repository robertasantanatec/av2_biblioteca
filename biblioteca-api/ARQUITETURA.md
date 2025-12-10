# 🏗️ Documentação da Arquitetura

## Visão Geral

Este projeto implementa uma API RESTful seguindo o padrão de arquitetura em camadas, especificamente o padrão **Controller/Repository**, com TypeScript, Express.js e TypeORM.

## Padrões Arquiteturais

### 1. Arquitetura em Camadas

```
┌─────────────────────────────────────────┐
│         Cliente HTTP (Postman,          │
│         Browser, cURL, etc)             │
└──────────────────┬──────────────────────┘
                   │
                   │ HTTP Request/Response
                   │
┌──────────────────▼──────────────────────┐
│      CAMADA DE APRESENTAÇÃO             │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │   LivroController                  │ │
│  │   - Rotas HTTP                     │ │
│  │   - Validações                     │ │
│  │   - Lógica de Negócio             │ │
│  │   - Tratamento de Erros           │ │
│  └──────────────┬─────────────────────┘ │
└─────────────────┼───────────────────────┘
                  │
                  │ Chamadas de Método
                  │
┌─────────────────▼───────────────────────┐
│      CAMADA DE ACESSO A DADOS           │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │   LivroRepository                  │ │
│  │   - CRUD Operations                │ │
│  │   - Queries TypeORM                │ │
│  │   - Abstração do BD               │ │
│  └──────────────┬─────────────────────┘ │
└─────────────────┼───────────────────────┘
                  │
                  │ TypeORM
                  │
┌─────────────────▼───────────────────────┐
│         BANCO DE DADOS                  │
│                                          │
│         SQLite (database.sqlite)        │
│                                          │
│  ┌────────────────────────────────────┐ │
│  │   Tabela: livros                   │ │
│  │   - id (PK)                        │ │
│  │   - titulo                         │ │
│  │   - autor                          │ │
│  │   - isbn (UNIQUE)                  │ │
│  │   - anoPublicacao                  │ │
│  │   - disponivel                     │ │
│  └────────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

## Responsabilidades das Camadas

### Controller Layer (LivroController)

**Responsabilidades:**
- ✅ Receber requisições HTTP (rotas, verbos, parâmetros)
- ✅ Validar dados de entrada (formato, obrigatoriedade)
- ✅ Aplicar regras de negócio
- ✅ Chamar métodos do Repository
- ✅ Formatar respostas HTTP
- ✅ Tratar exceções e erros

**Exemplo de Lógica de Negócio:**
```typescript
// Validação de ISBN único
const livroExistente = await this.livroRepository.buscarPorIsbn(isbn);
if (livroExistente) {
  res.status(409).json({ erro: 'ISBN já cadastrado' });
  return;
}

// Validação de ano de publicação
const anoAtual = new Date().getFullYear();
if (anoPublicacao < 1000 || anoPublicacao > anoAtual) {
  res.status(400).json({ erro: 'Ano inválido' });
  return;
}
```

### Repository Layer (LivroRepository)

**Responsabilidades:**
- ✅ Abstrair acesso ao banco de dados
- ✅ Executar operações CRUD usando TypeORM
- ✅ Isolar detalhes de persistência
- ✅ Retornar objetos do domínio (Entidades)

**Exemplo de Operação:**
```typescript
async criar(livro: Partial<Livro>): Promise<Livro> {
  const novoLivro = this.repository.create(livro);
  return await this.repository.save(novoLivro);
}
```

### Entity Layer (Livro)

**Responsabilidades:**
- ✅ Representar a estrutura de dados
- ✅ Mapear para tabela do banco (ORM)
- ✅ Definir tipos e constraints

**Exemplo:**
```typescript
@Entity('livros')
export class Livro {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 20, unique: true })
  isbn: string;
  
  // ... outros campos
}
```

## Fluxo de Uma Requisição

### Exemplo: POST /api/livros

```
1. Cliente envia POST com JSON
   ↓
2. Express.js recebe a requisição
   ↓
3. Middleware parse do body (express.json())
   ↓
4. Router direciona para LivroController.criar()
   ↓
5. Controller valida os dados
   ├─ Campos obrigatórios presentes?
   ├─ ISBN no formato correto?
   ├─ Ano de publicação válido?
   └─ ISBN já existe?
   ↓
6. Se validações OK, Controller chama Repository
   ↓
7. LivroRepository.criar() persiste no banco
   ├─ TypeORM cria objeto Livro
   ├─ TypeORM gera SQL INSERT
   └─ SQLite executa e retorna ID gerado
   ↓
8. Repository retorna entidade Livro
   ↓
9. Controller formata resposta JSON
   ↓
10. Express.js envia HTTP 201 com JSON ao cliente
```

## Princípios de Design Aplicados

### 1. Single Responsibility Principle (SRP)
Cada classe tem uma única responsabilidade:
- **Controller**: Gerencia HTTP e lógica de negócio
- **Repository**: Gerencia persistência de dados
- **Entity**: Representa estrutura de dados

### 2. Separation of Concerns
As camadas são independentes e podem ser modificadas sem afetar as outras:
- Mudar banco de dados? → Modifique apenas Repository
- Mudar validações? → Modifique apenas Controller
- Mudar estrutura de dados? → Modifique apenas Entity

### 3. Dependency Inversion Principle (DIP)
Controller depende da abstração do Repository, não da implementação:
```typescript
private livroRepository: LivroRepository;
```

### 4. Don't Repeat Yourself (DRY)
Lógica de persistência centralizada no Repository, evitando duplicação.

## Vantagens desta Arquitetura

### ✅ Testabilidade
- Fácil criar mocks do Repository
- Testes unitários isolados por camada
- Testes de integração claros

### ✅ Manutenibilidade
- Código organizado e previsível
- Fácil localizar onde fazer mudanças
- Reduz complexidade

### ✅ Escalabilidade
- Fácil adicionar novas entidades
- Padrão consistente em todo o projeto
- Preparado para crescimento

### ✅ Reutilização
- Repository pode ser usado por múltiplos controllers
- Lógica de persistência centralizada
- Entidades podem ser compartilhadas

## Tecnologias e Sua Função

### TypeScript
- Tipagem estática previne erros
- Autocomplete e IntelliSense
- Refatoração segura

### Express.js
- Roteamento HTTP
- Middlewares
- Simplicidade e flexibilidade

### TypeORM
- Abstração do banco de dados
- Migrations automáticas (synchronize: true)
- Type-safe queries
- Suporte a múltiplos bancos

### SQLite
- Desenvolvimento rápido
- Zero configuração
- Arquivo único
- Fácil migração para PostgreSQL/MySQL

## Evolução Futura

Esta arquitetura pode ser facilmente expandida:

### Service Layer (Opcional)
```
Controller → Service → Repository
```
Separar lógica de negócio complexa em Services.

### DTOs (Data Transfer Objects)
Objetos específicos para transferência de dados entre camadas.

### Validators
Biblioteca de validação (ex: class-validator) para validações mais robustas.

### Dependency Injection
Container DI (ex: tsyringe) para gerenciar dependências.

### Testing
- Unit tests com Jest
- Integration tests com Supertest
- E2E tests

## Conclusão

Esta arquitetura fornece:
- 🎯 Clareza de responsabilidades
- 🔧 Facilidade de manutenção
- 📈 Capacidade de escalar
- ✅ Conformidade com boas práticas
- 🎓 Aplicação de conceitos de POO e design patterns

É uma base sólida para aplicações backend profissionais.

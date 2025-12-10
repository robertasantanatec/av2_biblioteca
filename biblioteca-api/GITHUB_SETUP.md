# 🚀 Guia de Publicação no GitHub

## Passo a Passo para Subir o Projeto

### 1. Criar Repositório no GitHub

1. Acesse [GitHub](https://github.com)
2. Clique no botão **"+"** no canto superior direito
3. Selecione **"New repository"**
4. Configure:
   - **Repository name**: `biblioteca-api` (ou outro nome de sua preferência)
   - **Description**: "API RESTful para gerenciamento de biblioteca - Exercício de Back-end"
   - **Public** ou **Private**: Escolha conforme preferir
   - **NÃO** marque "Initialize with README" (já temos um)
5. Clique em **"Create repository"**

### 2. Inicializar Git Local

Abra o terminal na pasta do projeto e execute:

```bash
# Navegar para a pasta do projeto
cd biblioteca-api

# Inicializar repositório Git
git init

# Adicionar todos os arquivos
git add .

# Criar primeiro commit
git commit -m "Initial commit: API de gerenciamento de biblioteca"
```

### 3. Conectar ao Repositório Remoto

```bash
# Adicionar origem remota (substitua YOUR-USERNAME pelo seu usuário)
git remote add origin https://github.com/YOUR-USERNAME/biblioteca-api.git

# Verificar se foi adicionado corretamente
git remote -v
```

### 4. Enviar para o GitHub

```bash
# Enviar para o branch main
git branch -M main
git push -u origin main
```

### 5. Verificar no GitHub

Acesse seu repositório no GitHub e verifique se todos os arquivos foram enviados corretamente.

## Estrutura de Commits Recomendada

Para projetos futuros, considere commits mais granulares:

```bash
git add src/entities/Livro.ts
git commit -m "feat: Adicionar entidade Livro"

git add src/repositories/LivroRepository.ts
git commit -m "feat: Implementar LivroRepository com operações CRUD"

git add src/controllers/LivroController.ts
git commit -m "feat: Criar LivroController com endpoints REST"

git add README.md
git commit -m "docs: Adicionar documentação completa"
```

## Convenções de Commit

Use prefixos para organizar seus commits:

- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Documentação
- `refactor:` - Refatoração de código
- `test:` - Adição de testes
- `chore:` - Tarefas de manutenção

## Dicas Importantes

### .gitignore
O projeto já possui um arquivo `.gitignore` que previne o envio de:
- `node_modules/` (dependências)
- `*.sqlite` (banco de dados local)
- `dist/` (arquivos compilados)

### Não envie senhas ou dados sensíveis!
Se adicionar arquivo `.env` no futuro, sempre adicione ao `.gitignore`.

### README Profissional
O README já está completo com:
- Descrição do projeto
- Instruções de instalação
- Documentação de endpoints
- Exemplos de uso
- Informações sobre tecnologias

## Melhorias Futuras (Opcional)

### GitHub Actions
Adicione CI/CD para testes automatizados.

### GitHub Pages
Crie documentação interativa.

### Badges
Adicione badges ao README:
```markdown
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
```

### License
Adicione arquivo `LICENSE` se quiser especificar a licença do projeto.

## Comandos Git Úteis

```bash
# Ver status dos arquivos
git status

# Ver histórico de commits
git log --oneline

# Desfazer último commit (mantém alterações)
git reset --soft HEAD~1

# Atualizar repositório remoto após mudanças
git add .
git commit -m "Descrição das mudanças"
git push

# Criar nova branch
git checkout -b feature/nova-funcionalidade

# Voltar para main
git checkout main
```

## Link para Entrega

Após o push, copie a URL do seu repositório:
```
https://github.com/YOUR-USERNAME/biblioteca-api
```

Cole este link na plataforma de entrega do exercício.

## Checklist Final

- [ ] Repositório criado no GitHub
- [ ] Código enviado com sucesso
- [ ] README.md visível no repositório
- [ ] Arquivos sensíveis não enviados (node_modules, .sqlite)
- [ ] Código compila sem erros
- [ ] Documentação completa e clara
- [ ] Link do repositório copiado para entrega

---

**Boa sorte com a entrega! 🎓**

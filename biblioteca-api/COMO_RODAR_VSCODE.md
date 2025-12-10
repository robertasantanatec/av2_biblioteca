# 🚀 Como Rodar o Projeto no VS Code

## Pré-requisitos

Antes de começar, certifique-se de ter instalado:

1. **Node.js** (versão 16 ou superior)
   - Baixe em: https://nodejs.org/
   - Para verificar: `node --version`

2. **Visual Studio Code**
   - Baixe em: https://code.visualstudio.com/

3. **Git** (opcional, mas recomendado)
   - Baixe em: https://git-scm.com/

## Passo a Passo Completo

### 1️⃣ Descompactar o Projeto

1. Baixe o arquivo `biblioteca-api.zip`
2. Clique com o botão direito no arquivo
3. Selecione **"Extrair tudo..."** ou **"Descompactar aqui"**
4. Escolha uma pasta de sua preferência (ex: `Documentos/Projetos/`)

### 2️⃣ Abrir no VS Code

**Opção A - Pelo VS Code:**
1. Abra o Visual Studio Code
2. Clique em **File → Open Folder...** (ou `Ctrl+K Ctrl+O`)
3. Navegue até a pasta `biblioteca-api` extraída
4. Clique em **"Selecionar Pasta"**

**Opção B - Pelo Terminal:**
```bash
# Navegue até a pasta
cd caminho/para/biblioteca-api

# Abra no VS Code
code .
```

**Opção C - Clique direito na pasta:**
1. Vá até a pasta `biblioteca-api` no explorador de arquivos
2. Clique com botão direito
3. Selecione **"Abrir com Code"** (se disponível)

### 3️⃣ Abrir o Terminal Integrado

Dentro do VS Code:
- Pressione `` Ctrl+` `` (Ctrl + tecla acento grave)
- Ou vá em **Terminal → New Terminal** no menu superior
- Ou pressione `Ctrl+Shift+'`

### 4️⃣ Instalar Dependências

No terminal integrado do VS Code, digite:

```bash
npm install
```

Aguarde a instalação terminar (pode levar alguns minutos).

Você verá algo assim:
```
added 234 packages, and audited 235 packages in 45s
```

### 5️⃣ Rodar o Projeto

**Modo Desenvolvimento (recomendado):**
```bash
npm run dev
```

Você verá:
```
═══════════════════════════════════════════
  API de Gerenciamento de Biblioteca
═══════════════════════════════════════════
✓ Conexão com o banco de dados estabelecida
✓ Servidor rodando na porta 3000
✓ URL: http://localhost:3000
✓ API: http://localhost:3000/api/livros
═══════════════════════════════════════════
```

**Modo Produção:**
```bash
npm run build
npm start
```

### 6️⃣ Testar a API

**Opção 1 - Pelo Navegador:**
1. Abra o navegador
2. Acesse: `http://localhost:3000`
3. Você verá uma mensagem de boas-vindas

**Opção 2 - Pelo Terminal (cURL):**
```bash
# Em outro terminal, teste criar um livro
curl -X POST http://localhost:3000/api/livros \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Clean Code","autor":"Robert C. Martin","isbn":"978-0132350884","anoPublicacao":2008,"disponivel":true}'
```

**Opção 3 - Extensão REST Client (recomendado):**
1. Instale a extensão **REST Client** no VS Code
2. Crie um arquivo `test.http` na raiz do projeto
3. Cole:

```http
### Criar Livro
POST http://localhost:3000/api/livros
Content-Type: application/json

{
  "titulo": "Clean Code",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": true
}

### Listar Todos os Livros
GET http://localhost:3000/api/livros

### Buscar Livro por ID
GET http://localhost:3000/api/livros/1
```

4. Clique em **"Send Request"** acima de cada requisição

**Opção 4 - Insomnia/Postman:**
- Importe o arquivo `insomnia_collection.json` incluído no projeto

### 7️⃣ Parar o Servidor

No terminal onde o servidor está rodando:
- Pressione `Ctrl+C`
- Confirme se necessário

## 🔧 Extensões Recomendadas do VS Code

Instale estas extensões para melhor experiência:

1. **TypeScript**
   - Já vem instalado por padrão

2. **REST Client** (para testar API)
   - ID: `humao.rest-client`

3. **Thunder Client** (alternativa ao Postman)
   - ID: `rangav.vscode-thunder-client`

4. **ESLint** (linting de código)
   - ID: `dbaeumer.vscode-eslint`

5. **Prettier** (formatação de código)
   - ID: `esbenp.prettier-vscode`

6. **Error Lens** (mostra erros inline)
   - ID: `usernamehw.errorlens`

Para instalar:
1. Pressione `Ctrl+Shift+X`
2. Pesquise o nome da extensão
3. Clique em **Install**

## 📁 Estrutura de Pastas no VS Code

```
biblioteca-api/
├── 📂 src/
│   ├── 📂 config/
│   │   └── 📄 database.ts
│   ├── 📂 controllers/
│   │   └── 📄 LivroController.ts
│   ├── 📂 entities/
│   │   └── 📄 Livro.ts
│   ├── 📂 repositories/
│   │   └── 📄 LivroRepository.ts
│   └── 📄 index.ts
├── 📂 node_modules/           (criado após npm install)
├── 📄 package.json
├── 📄 tsconfig.json
├── 📄 README.md
└── 📄 .gitignore
```

## 🐛 Problemas Comuns

### Erro: "npm não é reconhecido"
**Solução:** Instale o Node.js e reinicie o VS Code

### Erro: "Cannot find module"
**Solução:** Execute `npm install` novamente

### Erro: "Port 3000 is already in use"
**Solução:** 
1. Feche outros programas usando a porta 3000
2. Ou mude a porta em `src/index.ts`:
```typescript
this.port = 3001; // ou outra porta
```

### Erro de TypeScript
**Solução:** 
```bash
npm install -g typescript
```

### Terminal não reconhece comandos npm
**Solução:**
1. Feche e abra o VS Code
2. Ou adicione Node.js ao PATH do sistema

## 💡 Dicas Úteis

### Hot Reload
Com `npm run dev`, o servidor reinicia automaticamente ao salvar arquivos!

### Atalhos do VS Code
- `Ctrl+P` - Buscar arquivo
- `Ctrl+Shift+F` - Buscar em todos os arquivos
- `Ctrl+B` - Toggle sidebar
- `F12` - Ir para definição
- `Alt+Shift+F` - Formatar documento

### Ver Logs
Mantenha o terminal aberto para ver logs das requisições:
```
[2024-12-05T10:30:15.000Z] POST /api/livros
[2024-12-05T10:30:20.000Z] GET /api/livros
```

### Debugar no VS Code
1. Pressione `F5`
2. Selecione **"Node.js"**
3. Adicione breakpoints clicando na margem esquerda do código

## 📝 Comandos Rápidos

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento (com hot reload)
npm run dev

# Compilar TypeScript
npm run build

# Rodar versão compilada
npm start

# Limpar cache do npm (se necessário)
npm cache clean --force
```

## ✅ Checklist Rápido

- [ ] Node.js instalado (`node --version`)
- [ ] VS Code instalado
- [ ] Pasta extraída
- [ ] Projeto aberto no VS Code
- [ ] Terminal integrado aberto (Ctrl+`)
- [ ] `npm install` executado com sucesso
- [ ] `npm run dev` executado
- [ ] Servidor rodando na porta 3000
- [ ] Teste realizado (browser ou cURL)

---

## 🎥 Resumo Visual

```
1. Extrair ZIP
   ↓
2. Abrir pasta no VS Code (Ctrl+K Ctrl+O)
   ↓
3. Abrir terminal (Ctrl+`)
   ↓
4. Digitar: npm install
   ↓
5. Digitar: npm run dev
   ↓
6. Acessar: http://localhost:3000
   ↓
7. Testar API! 🚀
```

---

**Pronto! Agora você está rodando a API localmente! 🎉**

Se tiver qualquer problema, revise este guia ou verifique a seção de problemas comuns.

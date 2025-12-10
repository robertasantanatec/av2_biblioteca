# Dados de Exemplo para Teste

## Livros para Cadastrar

### Livro 1 - Tecnologia
```json
{
  "titulo": "Clean Code: A Handbook of Agile Software Craftsmanship",
  "autor": "Robert C. Martin",
  "isbn": "978-0132350884",
  "anoPublicacao": 2008,
  "disponivel": true
}
```

### Livro 2 - Tecnologia
```json
{
  "titulo": "Design Patterns: Elements of Reusable Object-Oriented Software",
  "autor": "Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides",
  "isbn": "978-0201633610",
  "anoPublicacao": 1994,
  "disponivel": true
}
```

### Livro 3 - Literatura
```json
{
  "titulo": "1984",
  "autor": "George Orwell",
  "isbn": "978-0451524935",
  "anoPublicacao": 1949,
  "disponivel": false
}
```

### Livro 4 - Literatura
```json
{
  "titulo": "O Senhor dos Anéis: A Sociedade do Anel",
  "autor": "J.R.R. Tolkien",
  "isbn": "978-8533613379",
  "anoPublicacao": 1954,
  "disponivel": true
}
```

### Livro 5 - Ciência
```json
{
  "titulo": "Uma Breve História do Tempo",
  "autor": "Stephen Hawking",
  "isbn": "978-8580576467",
  "anoPublicacao": 1988,
  "disponivel": true
}
```

### Livro 6 - Tecnologia
```json
{
  "titulo": "The Pragmatic Programmer",
  "autor": "Andrew Hunt, David Thomas",
  "isbn": "978-0135957059",
  "anoPublicacao": 2019,
  "disponivel": false
}
```

### Livro 7 - Literatura Brasileira
```json
{
  "titulo": "Dom Casmurro",
  "autor": "Machado de Assis",
  "isbn": "978-8594318602",
  "anoPublicacao": 1899,
  "disponivel": true
}
```

### Livro 8 - Tecnologia
```json
{
  "titulo": "JavaScript: The Good Parts",
  "autor": "Douglas Crockford",
  "isbn": "978-0596517748",
  "anoPublicacao": 2008,
  "disponivel": true
}
```

## Testes de Validação

### Teste 1: ISBN Inválido (muito curto)
```json
{
  "titulo": "Teste ISBN Inválido",
  "autor": "Autor Teste",
  "isbn": "123",
  "anoPublicacao": 2020,
  "disponivel": true
}
```
**Resultado Esperado:** Erro 400 - ISBN inválido

### Teste 2: Ano de Publicação Futuro
```json
{
  "titulo": "Livro do Futuro",
  "autor": "Autor Teste",
  "isbn": "978-1234567890",
  "anoPublicacao": 2030,
  "disponivel": true
}
```
**Resultado Esperado:** Erro 400 - Ano de publicação inválido

### Teste 3: Campos Obrigatórios Faltando
```json
{
  "titulo": "Livro Incompleto",
  "autor": "Autor Teste"
}
```
**Resultado Esperado:** Erro 400 - Campos obrigatórios não preenchidos

### Teste 4: ISBN Duplicado
```json
{
  "titulo": "Livro Duplicado",
  "autor": "Outro Autor",
  "isbn": "978-0132350884",
  "anoPublicacao": 2020,
  "disponivel": true
}
```
**Resultado Esperado:** Erro 409 - ISBN já cadastrado

## Script de Teste Rápido

Use este script bash para popular o banco com dados de exemplo:

```bash
#!/bin/bash

BASE_URL="http://localhost:3000/api/livros"

# Livro 1
curl -X POST $BASE_URL \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Clean Code","autor":"Robert C. Martin","isbn":"978-0132350884","anoPublicacao":2008,"disponivel":true}'

# Livro 2
curl -X POST $BASE_URL \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Design Patterns","autor":"Gang of Four","isbn":"978-0201633610","anoPublicacao":1994,"disponivel":true}'

# Livro 3
curl -X POST $BASE_URL \
  -H "Content-Type: application/json" \
  -d '{"titulo":"1984","autor":"George Orwell","isbn":"978-0451524935","anoPublicacao":1949,"disponivel":false}'

# Livro 4
curl -X POST $BASE_URL \
  -H "Content-Type: application/json" \
  -d '{"titulo":"O Senhor dos Anéis","autor":"J.R.R. Tolkien","isbn":"978-8533613379","anoPublicacao":1954,"disponivel":true}'

echo "Livros cadastrados com sucesso!"
```

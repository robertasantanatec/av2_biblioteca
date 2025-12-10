import { Request, Response, Router } from 'express';
import { LivroRepository } from '../repositories/LivroRepository';

export class LivroController {
  public router: Router;
  private livroRepository: LivroRepository;

  constructor() {
    this.router = Router();
    this.livroRepository = new LivroRepository();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    this.router.post('/livros', this.criar.bind(this));
    this.router.get('/livros', this.buscarTodos.bind(this));
    this.router.get('/livros/:id', this.buscarPorId.bind(this));
    this.router.put('/livros/:id', this.atualizar.bind(this));
    this.router.patch('/livros/:id', this.atualizarParcial.bind(this));
    this.router.delete('/livros/:id', this.excluir.bind(this));
  }

  /**
   * POST /api/livros - Cadastra um novo livro
   */
  private async criar(req: Request, res: Response): Promise<void> {
    try {
      const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;

      // Validações de negócio
      if (!titulo || !autor || !isbn || !anoPublicacao) {
        res.status(400).json({
          erro: 'Campos obrigatórios não preenchidos',
          campos_obrigatorios: ['titulo', 'autor', 'isbn', 'anoPublicacao']
        });
        return;
      }

      // Validação do ISBN (formato básico)
      if (!/^[\d-]{10,17}$/.test(isbn)) {
        res.status(400).json({
          erro: 'ISBN inválido. Deve conter entre 10 e 17 caracteres (números e hífens)'
        });
        return;
      }

      // Validação do ano de publicação
      const anoAtual = new Date().getFullYear();
      if (anoPublicacao < 1000 || anoPublicacao > anoAtual) {
        res.status(400).json({
          erro: `Ano de publicação inválido. Deve estar entre 1000 e ${anoAtual}`
        });
        return;
      }

      // Verifica se o ISBN já existe
      const livroExistente = await this.livroRepository.buscarPorIsbn(isbn);
      if (livroExistente) {
        res.status(409).json({
          erro: 'ISBN já cadastrado no sistema',
          livro_existente: livroExistente
        });
        return;
      }

      // Cria o livro
      const novoLivro = await this.livroRepository.criar({
        titulo,
        autor,
        isbn,
        anoPublicacao,
        disponivel: disponivel !== undefined ? disponivel : true
      });

      res.status(201).json({
        mensagem: 'Livro cadastrado com sucesso',
        livro: novoLivro
      });
    } catch (erro) {
      console.error('Erro ao criar livro:', erro);
      res.status(500).json({
        erro: 'Erro interno ao cadastrar livro'
      });
    }
  }

  /**
   * GET /api/livros - Retorna todos os livros
   */
  private async buscarTodos(req: Request, res: Response): Promise<void> {
    try {
      const livros = await this.livroRepository.buscarTodos();

      res.status(200).json({
        total: livros.length,
        livros
      });
    } catch (erro) {
      console.error('Erro ao buscar livros:', erro);
      res.status(500).json({
        erro: 'Erro interno ao buscar livros'
      });
    }
  }

  /**
   * GET /api/livros/:id - Retorna um livro específico
   */
  private async buscarPorId(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      // Validação do ID
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          erro: 'ID inválido. Deve ser um número positivo'
        });
        return;
      }

      const livro = await this.livroRepository.buscarPorId(id);

      if (!livro) {
        res.status(404).json({
          erro: 'Livro não encontrado'
        });
        return;
      }

      res.status(200).json(livro);
    } catch (erro) {
      console.error('Erro ao buscar livro:', erro);
      res.status(500).json({
        erro: 'Erro interno ao buscar livro'
      });
    }
  }

  /**
   * PUT /api/livros/:id - Atualiza todas as informações de um livro
   */
  private async atualizar(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;

      // Validação do ID
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          erro: 'ID inválido. Deve ser um número positivo'
        });
        return;
      }

      // Validações de negócio (PUT exige todos os campos)
      if (!titulo || !autor || !isbn || !anoPublicacao || disponivel === undefined) {
        res.status(400).json({
          erro: 'Todos os campos são obrigatórios para atualização completa (PUT)',
          campos_obrigatorios: ['titulo', 'autor', 'isbn', 'anoPublicacao', 'disponivel']
        });
        return;
      }

      // Validação do ISBN
      if (!/^[\d-]{10,17}$/.test(isbn)) {
        res.status(400).json({
          erro: 'ISBN inválido. Deve conter entre 10 e 17 caracteres (números e hífens)'
        });
        return;
      }

      // Validação do ano de publicação
      const anoAtual = new Date().getFullYear();
      if (anoPublicacao < 1000 || anoPublicacao > anoAtual) {
        res.status(400).json({
          erro: `Ano de publicação inválido. Deve estar entre 1000 e ${anoAtual}`
        });
        return;
      }

      // Verifica se o livro existe
      const livroExistente = await this.livroRepository.buscarPorId(id);
      if (!livroExistente) {
        res.status(404).json({
          erro: 'Livro não encontrado'
        });
        return;
      }

      // Verifica se o ISBN já está sendo usado por outro livro
      if (isbn !== livroExistente.isbn) {
        const livroComIsbn = await this.livroRepository.buscarPorIsbn(isbn);
        if (livroComIsbn && livroComIsbn.id !== id) {
          res.status(409).json({
            erro: 'ISBN já está sendo usado por outro livro'
          });
          return;
        }
      }

      // Atualiza o livro
      const livroAtualizado = await this.livroRepository.atualizar(id, {
        titulo,
        autor,
        isbn,
        anoPublicacao,
        disponivel
      });

      res.status(200).json({
        mensagem: 'Livro atualizado com sucesso',
        livro: livroAtualizado
      });
    } catch (erro) {
      console.error('Erro ao atualizar livro:', erro);
      res.status(500).json({
        erro: 'Erro interno ao atualizar livro'
      });
    }
  }

  /**
   * PATCH /api/livros/:id - Atualiza parcialmente as informações de um livro
   */
  private async atualizarParcial(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      const dadosAtualizacao = req.body;

      // Validação do ID
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          erro: 'ID inválido. Deve ser um número positivo'
        });
        return;
      }

      // Verifica se há dados para atualizar
      if (Object.keys(dadosAtualizacao).length === 0) {
        res.status(400).json({
          erro: 'Nenhum campo fornecido para atualização'
        });
        return;
      }

      // Verifica se o livro existe
      const livroExistente = await this.livroRepository.buscarPorId(id);
      if (!livroExistente) {
        res.status(404).json({
          erro: 'Livro não encontrado'
        });
        return;
      }

      // Validações específicas para cada campo
      if (dadosAtualizacao.isbn) {
        if (!/^[\d-]{10,17}$/.test(dadosAtualizacao.isbn)) {
          res.status(400).json({
            erro: 'ISBN inválido. Deve conter entre 10 e 17 caracteres (números e hífens)'
          });
          return;
        }

        // Verifica se o ISBN já está sendo usado
        if (dadosAtualizacao.isbn !== livroExistente.isbn) {
          const livroComIsbn = await this.livroRepository.buscarPorIsbn(dadosAtualizacao.isbn);
          if (livroComIsbn && livroComIsbn.id !== id) {
            res.status(409).json({
              erro: 'ISBN já está sendo usado por outro livro'
            });
            return;
          }
        }
      }

      if (dadosAtualizacao.anoPublicacao) {
        const anoAtual = new Date().getFullYear();
        if (dadosAtualizacao.anoPublicacao < 1000 || dadosAtualizacao.anoPublicacao > anoAtual) {
          res.status(400).json({
            erro: `Ano de publicação inválido. Deve estar entre 1000 e ${anoAtual}`
          });
          return;
        }
      }

      // Atualiza apenas os campos fornecidos
      const livroAtualizado = await this.livroRepository.atualizar(id, dadosAtualizacao);

      res.status(200).json({
        mensagem: 'Livro atualizado com sucesso',
        livro: livroAtualizado
      });
    } catch (erro) {
      console.error('Erro ao atualizar livro:', erro);
      res.status(500).json({
        erro: 'Erro interno ao atualizar livro'
      });
    }
  }

  /**
   * DELETE /api/livros/:id - Remove um livro do sistema
   */
  private async excluir(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      // Validação do ID
      if (isNaN(id) || id <= 0) {
        res.status(400).json({
          erro: 'ID inválido. Deve ser um número positivo'
        });
        return;
      }

      // Verifica se o livro existe antes de excluir
      const livro = await this.livroRepository.buscarPorId(id);
      if (!livro) {
        res.status(404).json({
          erro: 'Livro não encontrado'
        });
        return;
      }

      // Exclui o livro
      const excluido = await this.livroRepository.excluir(id);

      if (excluido) {
        res.status(200).json({
          mensagem: 'Livro excluído com sucesso',
          livro_excluido: livro
        });
      } else {
        res.status(500).json({
          erro: 'Erro ao excluir livro'
        });
      }
    } catch (erro) {
      console.error('Erro ao excluir livro:', erro);
      res.status(500).json({
        erro: 'Erro interno ao excluir livro'
      });
    }
  }
}

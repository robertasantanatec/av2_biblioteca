import { Repository } from 'typeorm';
import { AppDataSource } from '../config/database';
import { Livro } from '../entities/Livro';

export class LivroRepository {
  private repository: Repository<Livro>;

  constructor() {
    this.repository = AppDataSource.getRepository(Livro);
  }

  /**
   * Cria um novo livro no banco de dados
   */
  async criar(livro: Partial<Livro>): Promise<Livro> {
    const novoLivro = this.repository.create(livro);
    return await this.repository.save(novoLivro);
  }

  /**
   * Retorna todos os livros cadastrados
   */
  async buscarTodos(): Promise<Livro[]> {
    return await this.repository.find();
  }

  /**
   * Busca um livro específico por ID
   */
  async buscarPorId(id: number): Promise<Livro | null> {
    return await this.repository.findOneBy({ id });
  }

  /**
   * Busca um livro por ISBN
   */
  async buscarPorIsbn(isbn: string): Promise<Livro | null> {
    return await this.repository.findOneBy({ isbn });
  }

  /**
   * Atualiza as informações de um livro
   */
  async atualizar(id: number, dadosAtualizados: Partial<Livro>): Promise<Livro | null> {
    const livro = await this.buscarPorId(id);
    
    if (!livro) {
      return null;
    }

    Object.assign(livro, dadosAtualizados);
    return await this.repository.save(livro);
  }

  /**
   * Remove um livro do banco de dados
   */
  async excluir(id: number): Promise<boolean> {
    const resultado = await this.repository.delete(id);
    return resultado.affected !== null && resultado.affected > 0;
  }
}

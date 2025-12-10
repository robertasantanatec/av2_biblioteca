import 'reflect-metadata';
import express, { Application, Request, Response, NextFunction } from 'express';
import { AppDataSource } from './config/database';
import { LivroController } from './controllers/LivroController';

class App {
  public app: Application;
  private port: number;

  constructor() {
    this.app = express();
    this.port = 3000;
    this.initializeMiddlewares();
    this.initializeDatabase();
  }

  private initializeMiddlewares(): void {
    // Middleware para parsing de JSON
    this.app.use(express.json());
    
    // Middleware para parsing de URL encoded
    this.app.use(express.urlencoded({ extended: true }));

    // Middleware de log de requisições
    this.app.use((req: Request, res: Response, next: NextFunction) => {
      console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
      next();
    });
  }

  private async initializeDatabase(): Promise<void> {
    try {
      await AppDataSource.initialize();
      console.log('✓ Conexão com o banco de dados estabelecida com sucesso');
      this.initializeRoutes();
      this.listen();
    } catch (erro) {
      console.error('✗ Erro ao conectar com o banco de dados:', erro);
      process.exit(1);
    }
  }

  private initializeRoutes(): void {
    // Rota raiz
    this.app.get('/', (req: Request, res: Response) => {
      res.json({
        mensagem: 'API de Gerenciamento de Biblioteca',
        versao: '1.0.0',
        endpoints: {
          livros: '/api/livros',
          documentacao: 'Consulte o README.md para mais informações'
        }
      });
    });

    // Rotas da API
    const livroController = new LivroController();
    this.app.use('/api', livroController.router);

    // Rota 404
    this.app.use((req: Request, res: Response) => {
      res.status(404).json({
        erro: 'Rota não encontrada',
        rota_solicitada: req.path
      });
    });

    // Middleware de tratamento de erros
    this.app.use((erro: Error, req: Request, res: Response, next: NextFunction) => {
      console.error('Erro não tratado:', erro);
      res.status(500).json({
        erro: 'Erro interno do servidor',
        mensagem: erro.message
      });
    });
  }

  public listen(): void {
    this.app.listen(this.port, () => {
      console.log('═══════════════════════════════════════════');
      console.log('  API de Gerenciamento de Biblioteca');
      console.log('═══════════════════════════════════════════');
      console.log(`✓ Servidor rodando na porta ${this.port}`);
      console.log(`✓ URL: http://localhost:${this.port}`);
      console.log(`✓ API: http://localhost:${this.port}/api/livros`);
      console.log('═══════════════════════════════════════════');
    });
  }
}

// Inicializa a aplicação
new App();

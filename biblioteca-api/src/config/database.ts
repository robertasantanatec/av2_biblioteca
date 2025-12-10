import { DataSource } from 'typeorm';
import { Livro } from '../entities/Livro';

export const AppDataSource = new DataSource({
  type: 'sqlite',
  database: './database.sqlite',
  synchronize: true, // Cria automaticamente as tabelas (apenas para desenvolvimento)
  logging: false,
  entities: [Livro],
  migrations: [],
  subscribers: [],
});

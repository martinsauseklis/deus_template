import "reflect-metadata";
import { DataSource } from "typeorm";


export const AppDataSource = new DataSource({
  type: "postgres",
  url: process.env.DATABASE_URL,
  entities: [], // add entities here
  synchronize: true, // disable in production
});

export const initializeDB = async () => {
  if (!AppDataSource.isInitialized) {
    await AppDataSource.initialize();
  }
};
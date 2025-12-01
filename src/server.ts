import express, { Request, Response } from "express";
import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

const app = express();

app.use(express.json());

const pool = new Pool({
  connectionString: process.env.db,
});

const initDB = async () => {
  await pool.query(`
  CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(30) UNIQUE NOT NULL,
    age INT,
    phone VARCHAR(11),
    address TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
  );
`);
  await pool.query(
    `
    CREATE TABLE IF NOT EXISTS  todos(
          id SERIAL PRIMARY KEY,
          user_id INT REFERENCES users(id) ON DELETE CASCADE,
          title VARCHAR(100) NOT NULL,
          description TEXT,
          completed BOOLEAN DEFAULT FALSE,
          due_date DATE,
          created_at TIMESTAMP DEFAULT NOW(),
          updated_at TIMESTAMP DEFAULT NOW()

    )
  `
  );
};
initDB();
app.listen(5000, () => {
  console.log("Server Is Running On port 5000");
});

app.get("/", (_req: Request, res: Response) => {
  res.json({
    status: "200",
    message: "Postgresql Typescript express Learning APP Running",
  });
});

app.post("/", (req: Request, res: Response) => {
  console.log(req.body);
  res.status(201).json({
    success: true,
    message: "Data Got From Post Req",
  });
});

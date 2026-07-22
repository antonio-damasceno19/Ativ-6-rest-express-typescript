import express, { Application, Request, Response, NextFunction } from 'express';
import productsRouter from './routes/products';
import ordersRouter from './routes/orders';

const app: Application = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/products', productsRouter);
app.use('/orders', ordersRouter);

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});

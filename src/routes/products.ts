import { Router, Request, Response, NextFunction } from 'express';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

const products: Product[] = [
  { id: 1, name: 'Smartphone', category: 'eletronicos', price: 1500 },
  { id: 2, name: 'Notebook', category: 'eletronicos', price: 4200 },
  { id: 3, name: 'Camiseta', category: 'vestuario', price: 80 },
  { id: 4, name: 'Fone de ouvido', category: 'eletronicos', price: 250 }
];

const router = Router();

router.get('/', (req: Request, res: Response, _next: NextFunction) => {
  const category = req.query.category?.toString().toLowerCase();

  if (category) {
    const filtered = products.filter(
      (product) => product.category.toLowerCase() === category
    );
    return res.status(200).json(filtered);
  }

  return res.status(200).json(products);
});

router.get('/:id', (req: Request, res: Response, _next: NextFunction) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id) || id < 0) {
    return res.status(400).json({ message: 'ID inválido. Deve ser um número não negativo.' });
  }

  const product = products.find((item) => item.id === id);

  if (!product) {
    return res.status(404).json({ message: 'Produto não encontrado.' });
  }

  return res.status(200).json(product);
});

export default router;

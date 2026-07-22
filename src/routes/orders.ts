import { Router, Request, Response, NextFunction } from 'express';

interface OrderRequestBody {
  customerName: string;
  productIds: number[];
}

interface OrderStatusBody {
  status: string;
}

const router = Router();

router.post('/', (req: Request<{}, {}, OrderRequestBody>, res: Response, _next: NextFunction) => {
  const { customerName, productIds } = req.body;

  if (!customerName || !Array.isArray(productIds)) {
    return res.status(400).json({ message: 'Body deve conter customerName e productIds.' });
  }

  return res.status(201).json({ customerName, productIds });
});

router.patch('/:id', (req: Request<{ id: string }, {}, OrderStatusBody>, res: Response, _next: NextFunction) => {
  const id = Number(req.params.id);
  const { status } = req.body;

  if (Number.isNaN(id) || id < 0) {
    return res.status(400).json({ message: 'ID inválido. Deve ser um número não negativo.' });
  }

  if (!status || typeof status !== 'string') {
    return res.status(400).json({ message: 'Body deve conter status como string.' });
  }

  return res.status(200).json({ id, status });
});

router.delete('/:id', (req: Request<{ id: string }>, res: Response, _next: NextFunction) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id) || id < 0) {
    return res.status(400).json({ message: 'ID inválido. Deve ser um número não negativo.' });
  }

  return res.sendStatus(204);
});

export default router;

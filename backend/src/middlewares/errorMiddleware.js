import { AppError } from '../errors/AppError.js';

export function errorMiddleware(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      message: error.message,
    });
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({
      message: 'JSON inválido.',
    });
  }

  console.error('Erro interno:', error);

  return res.status(500).json({
    message: 'Erro interno do servidor.',
  });
}
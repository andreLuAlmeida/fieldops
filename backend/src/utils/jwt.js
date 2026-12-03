import 'dotenv/config';
import jwt from 'jsonwebtoken';
import { randomUUID } from 'node:crypto';

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '8h';

if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET ausente ou insuficiente.');
}

export function generateToken(usuario) {
  return jwt.sign(
    {
      empresaId: usuario.empresaId,
      perfil: usuario.perfil,
    },
    JWT_SECRET,
    {
      subject: usuario.id,
      jwtid: randomUUID(),
      expiresIn: JWT_EXPIRES_IN,
      algorithm: 'HS256',
    }
  );
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET, {
    algorithms: ['HS256'],
  });
}
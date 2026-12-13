import Joi from 'joi';
import type { Credenciales } from '../types/auth';

export const loginSchema = Joi.object<Credenciales>({
  email: Joi.string().trim().email({ tlds: { allow: false } }).required().messages({
    'string.empty': 'El email es obligatorio',
    'string.email': 'El email no tiene un formato válido',
    'any.required': 'El email es obligatorio',
  }),
  password: Joi.string().min(8).required().messages({
    'string.empty': 'La contraseña es obligatoria',
    'string.min': 'La contraseña debe tener al menos 8 caracteres',
    'any.required': 'La contraseña es obligatoria',
  }),
});
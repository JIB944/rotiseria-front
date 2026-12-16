import Joi from 'joi';
import type { PlatoFormData } from '../types/plato';

const DIAS = ['lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom'];

export const platoSchema = Joi.object<PlatoFormData>({
  nombre: Joi.string().trim().min(2).max(60).required().messages({
    'string.empty': 'El nombre es obligatorio',
    'string.min': 'El nombre debe tener al menos 2 caracteres',
    'string.max': 'El nombre no puede superar los 60 caracteres',
    'any.required': 'El nombre es obligatorio',
  }),
  descripcion: Joi.string().trim().max(200).allow('').messages({
    'string.max': 'La descripción no puede superar los 200 caracteres',
  }),
  precio: Joi.number().positive().max(10000000).required().messages({
    'number.base': 'El precio debe ser un número',
    'number.positive': 'El precio debe ser mayor a 0',
    'number.max': 'El precio es demasiado alto',
    'any.required': 'El precio es obligatorio',
  }),
  categoria: Joi.string().required().messages({
    'string.empty': 'Elegí una categoría',
    'any.required': 'Elegí una categoría',
  }),
  imagenUrl: Joi.string()
    .trim()
    .uri({ scheme: ['http', 'https'] })
    .allow('')
    .messages({ 'string.uri': 'La URL de la imagen no es válida' }),
  disponible: Joi.boolean(),
  destacado: Joi.boolean(),
  dias: Joi.array()
    .items(Joi.string().valid(...DIAS))
    .min(1)
    .messages({
      'array.base': 'Elegí al menos un día',
      'array.min': 'Elegí al menos un día',
    }),
});
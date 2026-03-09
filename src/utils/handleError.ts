import { Response } from 'express';
import {
  ERROR_BAD_REQUEST,
  ERROR_NOT_FOUND,
  ERROR_DEFAULT,
} from './errors';

const handleError = (err: any, res: Response) => {
  if (err.name === 'CastError') {
    return res
      .status(ERROR_BAD_REQUEST)
      .send({ message: 'Передан некорректный идентификатор' });
  }

  if (err.name === 'ValidationError') {
    return res
      .status(ERROR_BAD_REQUEST)
      .send({ message: 'Переданы некорректные данные' });
  }

  if (err.statusCode === ERROR_NOT_FOUND) {
    return res
      .status(ERROR_NOT_FOUND)
      .send({ message: err.message || 'Ресурс не найден' });
  }

  return res
    .status(ERROR_DEFAULT)
    .send({ message: 'На сервере произошла ошибка' });
};

export default handleError;

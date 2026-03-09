import { Request, Response } from 'express';
import User from '../models/user';
import {
  ERROR_NOT_FOUND,
} from '../utils/errors';
import handleError from '../utils/handleError';

export const getUsers = (req: Request, res: Response) => {
  User.find({})
    .then((users) => res.send(users))
    .catch((err) => handleError(err, res));
};

export const getUserById = (req: Request, res: Response) => {
  User.findById(req.params.userId)
    .then((user) => {
      if (!user) {
        return handleError(
          { statusCode: ERROR_NOT_FOUND, message: 'Пользователь не найден' },
          res,
        );
      }
      return res.send(user);
    })
    .catch((err) => handleError(err, res));
};

export const createUser = (req: Request, res: Response) => {
  const { name, about, avatar } = req.body;

  User.create({ name, about, avatar })
    .then((user) => res.status(201).send(user))
    .catch((err) => handleError(err, res));
};

export const updateUser = (req: Request, res: Response) => {
  const { name, about } = req.body;

  User.findByIdAndUpdate(
    req.user?._id,
    { name, about },
    { new: true, runValidators: true },
  )
    .then((user) => {
      if (!user) {
        return handleError(
          { statusCode: ERROR_NOT_FOUND, message: 'Пользователь не найден' },
          res,
        );
      }
      return res.send(user);
    })
    .catch((err) => handleError(err, res));
};

export const updateAvatar = (req: Request, res: Response) => {
  const { avatar } = req.body;

  User.findByIdAndUpdate(
    req.user?._id,
    { avatar },
    { new: true, runValidators: true },
  )
    .then((user) => {
      if (!user) {
        return handleError(
          { statusCode: ERROR_NOT_FOUND, message: 'Пользователь не найден' },
          res,
        );
      }
      return res.send(user);
    })
    .catch((err) => handleError(err, res));
};

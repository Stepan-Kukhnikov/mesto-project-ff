import { Request, Response } from 'express';
import Card from '../models/card';
import { ERROR_NOT_FOUND } from '../utils/errors';
import handleError from '../utils/handleError';

export const getCards = (req: Request, res: Response) => {
  Card.find({})
    .then((cards) => res.send(cards))
    .catch((err) => handleError(err, res));
};

export const createCard = (req: Request, res: Response) => {
  const { name, link } = req.body;
  const owner = req.user?._id;

  Card.create({ name, link, owner })
    .then((card) => res.status(201).send(card))
    .catch((err) => handleError(err, res));
};

export const deleteCard = (req: Request, res: Response) => {
  Card.findByIdAndDelete(req.params.cardId)
    .then((card) => {
      if (!card) {
        return handleError(
          { statusCode: ERROR_NOT_FOUND, message: 'Карточка не найдена' },
          res,
        );
      }
      return res.send(card);
    })
    .catch((err) => handleError(err, res));
};

export const likeCard = (req: Request, res: Response) => {
  Card.findByIdAndUpdate(
    req.params.cardId,
    { $addToSet: { likes: req.user?._id } },
    { new: true },
  )
    .then((card) => {
      if (!card) {
        return handleError(
          { statusCode: ERROR_NOT_FOUND, message: 'Карточка не найдена' },
          res,
        );
      }
      return res.send(card);
    })
    .catch((err) => handleError(err, res));
};

export const dislikeCard = (req: Request, res: Response) => {
  Card.findByIdAndUpdate(
    req.params.cardId,
    { $pull: { likes: req.user?._id } },
    { new: true },
  )
    .then((card) => {
      if (!card) {
        return handleError(
          { statusCode: ERROR_NOT_FOUND, message: 'Карточка не найдена' },
          res,
        );
      }
      return res.send(card);
    })
    .catch((err) => handleError(err, res));
};

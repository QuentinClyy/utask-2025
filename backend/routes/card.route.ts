import { Router } from "express";
import { CardController } from '../controllers/card.controller'
import { authenticated } from '../middlewares/authentication'

const router = Router();

router.post(
  "/",
  authenticated,
  (req, res, next) => new CardController(req, res).createCard().catch(next)
);

router.get(
  "/column/:columnId",
  authenticated,
  (req, res, next) => new CardController(req, res).getCardsByColumnId().catch(next)
);

router.get(
  "/:id",
  authenticated,
  (req, res, next) => new CardController(req, res).getCardById().catch(next)
);

router.put(
  "/:id",
  authenticated,
  (req, res, next) => new CardController(req, res).updateCardById().catch(next)
);

router.delete(
  "/:id",
  authenticated,
  (req, res, next) => new CardController(req, res).deleteCardById().catch(next)
);

export default router;

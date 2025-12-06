import { Router } from "express";
import { BoardController } from '../controllers/board.controller'
import { authenticated } from '../middlewares/authentication'

const router = Router();

router.post(
  "/",
  authenticated,
  (req, res, next) => new BoardController(req, res).createBoard().catch(next)
);

router.get(
  "/user/:userId",
  authenticated,
  (req, res, next) => new BoardController(req, res).getBoardsByUserId().catch(next)
);

router.get(
  "/:id",
  authenticated,
  (req, res, next) => new BoardController(req, res).getBoardById().catch(next)
);

router.put(
  "/:id",
  authenticated,
  (req, res, next) => new BoardController(req, res).updateBoardById().catch(next)
);

router.delete(
  "/:id",
  authenticated,
  (req, res, next) => new BoardController(req, res).deleteBoardById().catch(next)
);

export default router;

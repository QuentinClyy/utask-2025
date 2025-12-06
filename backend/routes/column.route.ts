import { Router } from "express";
import { ColumnController } from '../controllers/column.controller'
import { authenticated } from '../middlewares/authentication'

const router = Router();

router.post(
  "/",
  authenticated,
  (req, res, next) => new ColumnController(req, res).createColumn().catch(next)
);

router.get(
  "/board/:boardId",
  authenticated,
  (req, res, next) => new ColumnController(req, res).getColumnsByBoardId().catch(next)
);

router.get(
  "/:id",
  authenticated,
  (req, res, next) => new ColumnController(req, res).getColumnById().catch(next)
);

router.put(
  "/:id",
  authenticated,
  (req, res, next) => new ColumnController(req, res).updateColumnById().catch(next)
);

router.delete(
  "/:id",
  authenticated,
  (req, res, next) => new ColumnController(req, res).deleteColumnById().catch(next)
);

export default router;

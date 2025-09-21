import { NextFunction, Request, Response } from 'express';
import { createAsyncFunction } from '../../utils/create.async.function';
import { userService } from './user.services';
import { sendResponse } from '../../utils/send.response';
import httpStatusCode from 'http-status-codes';

const createUser = createAsyncFunction(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userService.createUser(req.body);
    sendResponse(res, {
      statusCode: httpStatusCode.CREATED,
      success: true,
      message: 'User created successfully',
      data: user,
    });
  }
);

const getAllUsers = createAsyncFunction(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userService.getAllUsers();
    sendResponse(res, {
      statusCode: httpStatusCode.OK,
      success: true,
      message: 'User retrived successfully',
      data: user,
    });
  }
);

const userGetById = createAsyncFunction(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userService.getUserById(Number(req.params.id));
    sendResponse(res, {
      statusCode: httpStatusCode.OK,
      success: true,
      message: 'User retrived successfully',
      data: user,
    });
  }
);

const updateUser = createAsyncFunction(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userService.updateUser(Number(req.params.id), req.body);
    sendResponse(res, {
      statusCode: httpStatusCode.OK,
      success: true,
      message: 'User updated successfully',
      data: user,
    });
  }
);

const deleteUser = createAsyncFunction(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userService.deleteUser(Number(req.params.id));
    sendResponse(res, {
      statusCode: httpStatusCode.OK,
      success: true,
      message: 'User deleted successfully',
      data: user,
    });
  }
);

export const userController = {
  createUser,
  getAllUsers,
  userGetById,
  updateUser,
  deleteUser
};

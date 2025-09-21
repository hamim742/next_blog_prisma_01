import httpStatusCode from 'http-status-codes';
import { NextFunction, Request, Response } from 'express';

export const globalErrorHandelar = async (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Something went wrong';

  if (err.code === 'P2002') {
    statusCode = httpStatusCode.BAD_REQUEST;
    message = 'Email already exist';
  }

  if (err.name === 'PrismaClientValidationError') {
    statusCode = httpStatusCode.BAD_REQUEST;
    message = 'Require field is missing';
  }
  res.status(statusCode).json({
    success: false,
    message,
  });
};

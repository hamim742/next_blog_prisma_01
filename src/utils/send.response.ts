import { Response } from 'express';

interface Itotal {
  total: number;
}

interface IResponse<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data: T;
  metaData?: Itotal;
}
export const sendResponse = <T>(res: Response, data: IResponse<T>) => {
  res.status(200).json({
    statusCode: data.statusCode,
    success: data.success,
    message: data.message,
    data: data.data,
    metaData: data.metaData,
  });
};

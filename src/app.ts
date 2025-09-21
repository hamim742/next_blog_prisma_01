import express, { Application } from 'express';
import cors from 'cors';
import compress from 'compression';
import { notFound } from './middleware/route.not.found';
import { router } from './routes/routes';
import { globalErrorHandelar } from './middleware/global.error';
const app:Application = express();

//middleware
app.use(cors());
app.use(express.json());
app.use(compress());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: 'http://localhost:3000',
  })
);

//routes
app.use('/api/v1', router);

//running server
app.get('/', (req, res) => {
  res.send('Server Running 🚀');
});

//global error handler
app.use(globalErrorHandelar);

//not found
app.use(notFound);

export default app;

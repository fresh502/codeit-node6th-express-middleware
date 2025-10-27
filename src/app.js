import express from 'express';
import productRouter from './productRouter.js';
import userRouter from './userRouter.js';

const app = express();

app.use((req, res, next) => {
  console.log('전역 미들웨어 로그');
  next();
});

app.use('/products', productRouter);
app.use('/users', userRouter);

app.listen(3000, () => {
  console.log('Server is listening on 3000');
});

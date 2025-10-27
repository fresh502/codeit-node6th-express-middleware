import express from 'express';
import productRouter from './productRouter.js';
import userRouter from './userRouter.js';
import multer from 'multer';

const app = express();

app.use((req, res, next) => {
  console.log('전역 미들웨어 로그');
  next();
});

const upload = multer({ dest: 'upload/' });

app.use('/products', productRouter);
app.use('/users', userRouter);
app.post('/files', upload.single('attachment'), (req, res) => {
  console.log(req.file);
  const { filename } = req.file;
  const path = `/files/${filename}`;
  res.json({ path });
});

app.use('/files', express.static('upload'));

app.listen(3000, () => {
  console.log('Server is listening on 3000');
});

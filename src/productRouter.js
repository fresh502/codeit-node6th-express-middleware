import express from 'express';

const productRouter = express.Router();

productRouter.use((req, res, next) => {
  console.log('ProductRouter 미들웨어 로그');
  next();
});

productRouter
  .route('/')
  .get((req, res) => {
    res.json({ message: 'Product 목록' });
  })
  .post((req, res) => {
    res.json({ message: 'Product 추가하기' });
  });

productRouter
  .route('/:id')
  .get((req, res) => {
    res.json({ message: 'Product 정보' });
  })
  .patch((req, res) => {
    res.json({ message: 'Product 수정하기' });
  })
  .delete((req, res) => {
    res.json({ message: 'Product 삭제하기' });
  });

export default productRouter;

import express from 'express';

const userRouter = express.Router();

userRouter.use((req, res, next) => {
  console.log('UserRouter 미들웨어 로그');
  next();
});

userRouter
  .route('/')
  .get((req, res) => {
    res.json({ message: 'User 목록' });
  })
  .post((req, res) => {
    res.json({ message: 'User 추가하기' });
  });

userRouter
  .route('/:id')
  .get((req, res) => {
    res.json({ message: 'User 정보' });
  })
  .patch((req, res) => {
    res.json({ message: 'User 수정하기' });
  })
  .delete((req, res) => {
    res.json({ message: 'User 삭제하기' });
  });

export default userRouter;

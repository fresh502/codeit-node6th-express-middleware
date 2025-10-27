import express from 'express';

const app = express();

function loggingMiddleware(req, res, next) {
  console.log('로깅 미들웨어 실행');
  next();
}

function SecondLoggingMiddleware(req, res, next) {
  console.log('두번째 로깅 미들웨어 실행');
  next();
}

app.use(loggingMiddleware);
app.use(express.static('public'));
app.use('/users', SecondLoggingMiddleware);
// app.use('/users', loggingMiddleware);

function authenticate(req, res, next) {
  console.log('authenticate 미들웨어 실행');
  req.users = 'Codeit';
  // try {
  //   // 인증 관련 로직 처리
  //   throw new Error('인증 실패');
  // } catch (e) {
  //   next(e);
  // }
  next();
}

function handler(req, res) {
  console.log('라우트 핸들러 콜백 실행');
  console.log('user:', req.user);
  res.json({ message: 'Hello World' });
}

function errorHandler(err, req, res, next) {
  console.error('에러 출력');
  console.error(err);
  if (err) {
    return res.send('오류 발생');
  }
  res.send('알 수 없는 오류');
}

app.get('/', authenticate, handler);
app.get('/users', authenticate, (req, res) => {
  console.log('users 라우트 핸들러 실행');
  console.log('user:', req.user);
  res.json({ message: 'Hello Users' });
});
app.get('/users/home', authenticate, (req, res) => {
  console.log('users home 라우트 핸들러 실행');
  console.log('user:', req.user);
  res.json({ message: 'Hello Users' });
});

app.use(errorHandler);

app.listen(3000, () => {
  console.log('Server is listening on 3000');
});

import express from 'express';

const router = express.Router();

let counter = 0;
const numbers = [1, 2, 3, 4, 5];

/* GET home page. */
router.get('/', (req, res, _next) => {
  counter++;
  res.render('index', {
    title: 'ricardo toledo cano',
    counter,
    numbers,
  });
});

export default router;
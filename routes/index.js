var express = require('express');
var router = express.Router();

const answers = require('../data/data.json');
/* GET home page. */
router.get('/', function(req, res, next) {

  const randomIndex = Math.floor(Math.random() * answers.length);
  const randomAnswer = answers[randomIndex];

  res.render('index', { 
    title: 'Magic 8 Ball',
    answer: randomAnswer
  });

});

module.exports = router;

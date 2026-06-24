const express = require('express');
const router = express.Router();
const lotteryController = require('../controllers/lotteryController');

// GET: 检查用户是否已抽奖
router.get('/check', lotteryController.checkUserLottery);

// POST: 保存抽奖结果
router.post('/save', lotteryController.saveLotteryResult);

module.exports = router;
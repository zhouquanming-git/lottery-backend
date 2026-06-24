const express = require('express');
const router = express.Router();

// 导入各路由模块
const userRoutes = require('./userRoutes');
const lotteryRoutes = require('./lotteryRoutes');
const wechatRoutes = require('./wechatRoutes');

// 注册路由
router.use('/api/user', userRoutes);
router.use('/api/lottery', lotteryRoutes);
router.use('/api/wechat', wechatRoutes);

// 健康检查
router.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: Date.now() });
});

module.exports = router;
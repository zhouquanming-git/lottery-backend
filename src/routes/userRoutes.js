const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// 用户相关路由
router.get('/info', userController.getUserInfo);

module.exports = router;  // ✅ 导出 router
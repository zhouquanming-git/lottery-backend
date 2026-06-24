const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');
const config = require('./config');

const app = express();

// 中间件
app.use(helmet({
    crossOriginResourcePolicy: false,
    xContentTypeOptions: false  // 关闭 X-Content-Type-Options
})); //设置 HTTP 安全头，防止常见 Web 攻击。
app.use(cors());   //允许跨域请求，让前端（不同端口/域名）能访问后端 API。
app.use('/images', express.static(path.join(__dirname, '../public/images'))); //提供静态文件服务，让前端可以访问图片资源。
app.use(express.json()); //解析 JSON 格式的请求体（body）。
app.use(express.urlencoded({ extended: true })); //解析 URL 编码格式的请求体（表单数据）。

// 日志中间件（可选）
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    console.log('当前目录:', __dirname);
    console.log('静态文件路径:', path.join(__dirname, 'public/images'));
    next();
}); //记录每个请求的日志。

// 注册路由
app.use(routes);

// 404处理
app.use((req, res) => {
    res.status(404).json({
        code: 404,
        success: false,
        message: '接口不存在'
    });
});

// 错误处理中间件
app.use(errorHandler);

module.exports = app;
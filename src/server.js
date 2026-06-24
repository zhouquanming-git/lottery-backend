const app = require('./app');
const config = require('./config');
const sequelize = require('./config/database');

const PORT = config.port;

// 启动服务器
async function startServer() {
    try {
        // 测试数据库连接
        await sequelize.authenticate();
        console.log('✅ 数据库连接成功');
        // 启动服务
        app.listen(PORT, () => {
            console.log(`🚀 服务已启动: http://localhost:${PORT}`);
            console.log(`📝 环境: ${config.env}`);
        });
    } catch (error) {
        console.error('❌ 启动服务失败:', error);
        process.exit(1);
    }
}

startServer();
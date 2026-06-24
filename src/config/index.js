const dotenv = require('dotenv');
dotenv.config();

module.exports = {
    port: process.env.PORT || 3000,
    env: process.env.NODE_ENV || 'development',
    
    database: {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        dialect: 'mysql',
        logging: process.env.NODE_ENV === 'development'
    },
    
    wechat: {
        appid: process.env.WECHAT_APPID,
        secret: process.env.WECHAT_SECRET
    },
    
    jwt: {
        secret: process.env.JWT_SECRET,
        expiresIn: '7d'
    }
};
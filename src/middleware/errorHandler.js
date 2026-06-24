const Response = require('../utils/response');

module.exports = (err, req, res, next) => {
    console.error('错误:', err);
    
    const status = err.status || 500;
    const message = err.message || '服务器内部错误';
    
    res.status(status).json(Response.error(message, status));
};
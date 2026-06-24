// ✅ controllers/userController.js
const Response = require('../utils/response');

class UserController {
    // 获取用户信息
    async getUserInfo(req, res) {
        try {
            const { openid } = req.query;
            
            // 模拟数据
            const userInfo = {
                openid: openid || 'o6zAJs2MP7oEWrzxTf-lR7gPpDIQ',
                nickname: '用户',
                avatar: 'https://example.com/avatar.jpg'
            };
            
            return res.json(Response.success(userInfo));
        } catch (error) {
            return res.json(Response.error('获取用户信息失败'));
        }
    }
}

// ✅ 导出实例
module.exports = new UserController();
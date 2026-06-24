const Response = require('../utils/response');
const wechatService = require('../services/wechatService');

class WechatController {
    // 微信登录
    async login(req, res) {
        try {
            const { code } = req.body;
            
            if (!code) {
                return res.json(Response.fail('缺少code参数'));
            }
            
            // 调用微信接口换取openid
            const result = await wechatService.getOpenid(code);
            
            // TODO: 检查用户是否存在于数据库，不存在则创建
            
            return res.json(Response.success({
                openid: result.openid,
                isNewUser: true
            }, '登录成功'));
        } catch (error) {
            console.error('登录失败:', error);
            return res.json(Response.error('登录失败'));
        }
    }
}

module.exports = new WechatController();
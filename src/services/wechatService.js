const axios = require('axios');
const config = require('../config');

class WechatService {
    /**
     * 用 code 换取 openid
     */
    async getOpenid(code) {
        try {
            const url = 'https://api.weixin.qq.com/sns/jscode2session';
            const params = {
                appid: config.wechat.appid,
                secret: config.wechat.secret,
                js_code: code,
                grant_type: 'authorization_code'
            };
            
            const response = await axios.get(url, { params });
            
            if (response.data.errcode) {
                throw new Error(`微信接口错误: ${response.data.errmsg}`);
            }
            
            return {
                openid: response.data.openid,
                session_key: response.data.session_key
            };
            
        } catch (error) {
            console.error('获取openid失败:', error);
            throw error;
        }
    }
}

module.exports = new WechatService();
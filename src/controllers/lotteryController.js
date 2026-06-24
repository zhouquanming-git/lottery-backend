const LotteryRecord = require('../models/LotteryRecord');
const Response = require('../utils/response');

class LotteryController {
    // 检查用户是否已抽奖
    async checkUserLottery(req, res) {
        try {
            const { openid } = req.query;
            
            if (!openid) {
                return res.json(Response.fail('缺少openid参数'));
            }
            
            const record = await LotteryRecord.findOne({
                where: { openid },
                order: [['created_at', 'DESC']]
            });
            
            return res.json(Response.success({
                hasDrawn: !!record,
                record: record || null
            }));
            
        } catch (error) {
            console.error('检查抽奖状态失败:', error);
            return res.json(Response.error('服务器错误'));
        }
    }
    
    // 保存抽奖结果
    async saveLotteryResult(req, res) {
        try {
            const { openid, score, prize, prize_level } = req.body;
            const ip = req.ip || req.connection.remoteAddress;
            
            // 检查是否已抽过
            const existing = await LotteryRecord.findOne({
                where: { openid }
            });
            
            if (existing) {
                return res.json(Response.fail('您已参与过抽奖'));
            }
            
            const record = await LotteryRecord.create({
                openid,
                score,
                prize,
                prize_level,
                ip
            });
            
            return res.json(Response.success({
                record
            }, '抽奖记录保存成功'));
            
        } catch (error) {
            console.error('保存抽奖结果失败:', error);
            return res.json(Response.error('服务器错误'));
        }
    }
}

module.exports = new LotteryController();
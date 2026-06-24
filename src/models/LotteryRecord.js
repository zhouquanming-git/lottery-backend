const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const LotteryRecord = sequelize.define('LotteryRecord', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    openid: {
        type: DataTypes.STRING(100),
        allowNull: false,
        comment: '用户openid'
    },
    score: {
        type: DataTypes.INTEGER,
        allowNull: false,
        comment: '抽奖得分'
    },
    prize: {
        type: DataTypes.STRING(100),
        allowNull: true,
        comment: '奖品名称'
    },
    prize_level: {
        type: DataTypes.STRING(20),
        allowNull: true,
        comment: '奖品等级: s-tier, a-tier, b-tier...'
    },
    is_used: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
        comment: '是否已使用'
    },
    used_at: {
        type: DataTypes.DATE,
        allowNull: true
    },
    ip: {
        type: DataTypes.STRING(50),
        allowNull: true
    }
}, {
    tableName: 'lottery_records',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
});

module.exports = LotteryRecord;
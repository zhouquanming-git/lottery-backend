lottery-backend/
├── src/
│   ├── config/                 # 配置文件
│   │   ├── index.js            # 主配置入口
│   │   ├── database.js         # 数据库配置
│   │   ├── wechat.js           # 微信小程序配置
│   │   └── redis.js            # Redis配置（可选）
│   │
│   ├── controllers/            # 控制器（处理业务逻辑）
│   │   ├── userController.js   # 用户相关
│   │   ├── lotteryController.js # 抽奖相关
│   │   └── wechatController.js # 微信相关
│   │
│   ├── models/                 # 数据模型（数据库表结构）
│   │   ├── User.js             # 用户模型
│   │   ├── LotteryRecord.js    # 抽奖记录模型
│   │   └── Prize.js            # 奖品模型
│   │
│   ├── routes/                 # 路由（API接口定义）
│   │   ├── index.js            # 路由入口
│   │   ├── userRoutes.js       # 用户接口
│   │   ├── lotteryRoutes.js    # 抽奖接口
│   │   └── wechatRoutes.js     # 微信接口
│   │
│   ├── middleware/             # 中间件
│   │   ├── auth.js             # 身份验证
│   │   ├── errorHandler.js     # 错误处理
│   │   ├── logger.js           # 日志记录
│   │   └── rateLimiter.js      # 限流控制
│   │
│   ├── services/               # 服务层（第三方服务）
│   │   ├── wechatService.js    # 微信API服务
│   │   ├── emailService.js     # 邮件服务（可选）
│   │   └── smsService.js       # 短信服务（可选）
│   │
│   ├── utils/                  # 工具函数
│   │   ├── response.js         # 统一响应格式
│   │   ├── validator.js        # 数据验证
│   │   ├── crypto.js           # 加密工具
│   │   └── logger.js           # 日志工具
│   │
│   ├── constants/              # 常量定义
│   │   ├── errorCodes.js       # 错误码
│   │   ├── prizeLevels.js      # 奖品等级
│   │   └── statusCodes.js      # HTTP状态码
│   │
│   ├── validators/             # 请求参数验证
│   │   ├── lotteryValidator.js # 抽奖参数验证
│   │   └── userValidator.js    # 用户参数验证
│   │
│   ├── app.js                  # Express应用初始化
│   └── server.js               # 服务启动入口
│
├── database/                   # 数据库相关
│   ├── migrations/             # 数据库迁移文件
│   └── seeders/                # 初始数据填充
│
├── logs/                       # 日志文件
│   ├── access.log
│   └── error.log
│
├── tests/                      # 测试文件
│   ├── unit/
│   └── integration/
│
├── .env                        # 环境变量（不提交git）
├── .env.example                # 环境变量示例
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── ecosystem.config.js         # PM2部署配置（可选）
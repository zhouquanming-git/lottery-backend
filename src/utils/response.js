/**
 * 统一响应格式
 */
class Response {
    static success(data, message = '成功') {
        return {
            code: 0,
            success: true,
            message: message,
            data: data || null,
            timestamp: Date.now()
        };
    }
    
    static fail(message = '失败', code = -1) {
        return {
            code: code,
            success: false,
            message: message,
            data: null,
            timestamp: Date.now()
        };
    }
    
    static error(message = '系统错误', code = 500) {
        return {
            code: code,
            success: false,
            message: message,
            data: null,
            timestamp: Date.now()
        };
    }
}

module.exports = Response;
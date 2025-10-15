class ResponseUtil {
  static success(data, message = 'Success') {
    return {
      success: true,
      data,
      message
    };
  }

  static error(code, message, statusCode = 500) {
    return {
      success: false,
      error: {
        code,
        message
      },
      statusCode
    };
  }

  static notFound(message = 'Resource not found') {
    return this.error('NOT_FOUND', message, 404);
  }

  static serverError(message = 'Internal server error') {
    return this.error('SERVER_ERROR', message, 500);
  }

  static serviceUnavailable(message = 'Service temporarily unavailable') {
    return this.error('SERVICE_UNAVAILABLE', message, 503);
  }
}

module.exports = ResponseUtil;

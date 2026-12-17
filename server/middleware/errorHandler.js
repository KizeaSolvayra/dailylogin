export class AppError extends Error {
  constructor(status, code, message, extra = undefined) {
    super(message);
    this.status = status;
    this.code = code;
    this.extra = extra;
  }
}

export function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    const body = {
      error: {
        code: err.code,
        message: err.message,
      },
    };
    if (err.extra) {
      Object.assign(body, err.extra);
    }
    return res.status(err.status).json(body);
  }

  // Handle malformed JSON bodies safely
  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      error: {
        code: 'INVALID_INPUT',
        message: 'Format JSON tidak valid.',
      },
    });
  }

  // Never log PII (emails, tokens, request bodies)
  console.error('[API Error]', err?.name || 'Error', err?.message || 'Unknown error');

  return res.status(500).json({
    error: {
      code: 'SERVER_ERROR',
      message: 'Terjadi kesalahan pada server. Silakan coba lagi.',
    },
  });
}

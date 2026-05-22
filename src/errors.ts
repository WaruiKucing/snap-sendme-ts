export class SnapError extends Error {
  statusCode: number;
  code: string;
  details: string;

  constructor(statusCode: number, code: string, message: string, details: string = '') {
    super(
      details
        ? `Faspay API error (HTTP ${statusCode}, Code: ${code}): ${message} - ${details}`
        : `Faspay API error (HTTP ${statusCode}, Code: ${code}): ${message}`
    );
    this.name = 'SnapError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export function isApiError(err: unknown): err is SnapError {
  return err instanceof SnapError;
}

export function isNotFoundError(err: unknown): boolean {
  return err instanceof SnapError && err.statusCode === 404;
}

export function isAuthenticationError(err: unknown): boolean {
  return err instanceof SnapError && err.statusCode === 401;
}

export function isValidationError(err: unknown): boolean {
  return err instanceof SnapError && err.statusCode === 400;
}

export function isServerError(err: unknown): boolean {
  return err instanceof SnapError && err.statusCode >= 500;
}

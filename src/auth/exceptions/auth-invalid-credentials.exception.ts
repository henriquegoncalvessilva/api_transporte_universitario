export class AuthInvalidCredentialsException extends Error {
  constructor() {
    super('Invalid credentials');
  }
}

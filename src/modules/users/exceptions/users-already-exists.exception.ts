export class UsersAlreadyExistException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UsersAlreadyExistException';
  }
}

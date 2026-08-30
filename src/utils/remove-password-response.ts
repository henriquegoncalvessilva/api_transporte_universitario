export function removePassword<T extends { password: string }>(
    user: T,
  ) {
    const { password, ...userWithoutPassword } = user;
  
    return userWithoutPassword;
  }
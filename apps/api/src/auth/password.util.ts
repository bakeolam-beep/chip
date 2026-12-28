import * as bcryptjs from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  return bcryptjs.hash(password, 10);
}

export async function comparePasswords(plain: string, hash: string): Promise<boolean> {
  return bcryptjs.compare(plain, hash);
<<<<<<< HEAD
}
=======
}
>>>>>>> 011b71a97e9024c0067acbcf19dfbee1864c5765

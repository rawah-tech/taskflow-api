import bcrypt from "bcryptjs";
export const hashPassword = (p) => bcrypt.hash(p, 10);
export const verifyPassword = (p, hash) => bcrypt.compare(p, hash);

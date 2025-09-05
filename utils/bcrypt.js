import bcrypt from "bcrypt"

const saltRound = Number(process.env.BCRYPT_ROUNDS || 10);


export const hashPassword = async (password) => {
  return await bcrypt.hash(password, saltRound);
};

export const checkPassword = async (password,recievedPassword) =>{
  return await bcrypt.compare(password,recievedPassword)
}
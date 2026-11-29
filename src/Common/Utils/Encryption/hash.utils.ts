import { compareSync, hashSync } from 'bcrypt'


export const generateHash = (plainText: string, saltRounds: number = parseInt(process.env.SALT_ROUNDS as string)) => {
    return hashSync(plainText, saltRounds)
}


export const compareHash = (plainText: string, cipherText: string) => {
    return compareSync(plainText, cipherText)
}
import JWT from 'jsonwebtoken'


export interface UserTokenPayload{
    id: string
}

const JWT_SECRET = 'myjwtsecert'
export function createUserToken(payload: UserTokenPayload){
    const token = JWT.sign(payload, JWT_SECRET, { expiresIn: '1h' })
    return token    
}

export function verifyUserToken(token: string){
    try {
        const verify = JWT.verify(token, JWT_SECRET) as UserTokenPayload;//type casting done here.
        return verify;
    } catch (error) {
        throw new Error('Invalid token..');
    } 
}
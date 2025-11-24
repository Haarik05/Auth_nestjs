import * as jwt from 'jsonwebtoken';



const SECRET = 'b7b9b0ef7ebd5e3e316e7fd821a5c8e0f9bfefa15bb3bd65e00271159a1d6887';

export async function generateToken(payload){
    return jwt.sign(payload, SECRET, {expiresIn: '1h'} )
}

export async function verifyToken(token: string) {
    try{
      
         return jwt.verify(token, SECRET);
         
    }catch(err){
        throw new Error(`Invalid token`)
    }

}
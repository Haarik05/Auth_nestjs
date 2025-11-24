import { Inject, Injectable } from "@nestjs/common";
import * as bcrypt from 'bcryptjs';
import { generateToken } from "src/jwt.implementation";
import { UserService } from "src/user/user.service";


@Injectable()
export class AuthService{

    constructor(private  readonly userService: UserService){}

    async register(email: string, password: string){
        const isUserAlreadyPresent = await this.userService.findByEmail(email)
        if(isUserAlreadyPresent) return 'User is already registered using the given emailId';
        
        const hashedValue = await bcrypt.hash(password, 10);
        return await this.userService.createUser(email, hashedValue);     
    }

    async login(email: string, password: string){
    try{
        const userData = await this.userService.findByEmail(email);
        if(!userData) throw new Error(`User is not created, Please register`)
        
        const isMatched = await bcrypt.compare(password, userData.password);
        if(!isMatched) throw new Error(`Invalid password`);

        const token =  await generateToken({username: email})
        return {token}
    }catch(err){
        return err.message;
    }
       
    }
}
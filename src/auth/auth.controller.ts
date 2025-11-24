import { Body, Controller, Post } from "@nestjs/common";
import { AuthService } from "./auth.service";

@Controller('auth')
export class AuthController{
    constructor( private readonly authService: AuthService){
    }

    @Post('register')
    async register(@Body() body: {email: string, password: string}){
        try{
            return this.authService.register(body.email, body.password)
        }catch(err){
            return err.message
        }
      
    };

    @Post('login')
    async login(@Body() body: {email: string, password: string}){
        try{
            return this.authService.login(body.email, body.password)
        }catch(err){
            return err.message
        }
      
    }

}
import { Injectable } from "@nestjs/common";
import {Repository} from 'typeorm';
import {InjectRepository} from '@nestjs/typeorm';
import { user_data } from "./user.entity";

@Injectable()
export class UserService{
    constructor(@InjectRepository(user_data) private userRepo: Repository<user_data>){

    };

    async createUser(email: string, password: string){
         const response = this.userRepo.create({username: email, password});
         this.userRepo.save(response);
         console.log("the response =->", response)
         return 'Success'
    };

    async findByEmail(email: string): Promise<{userName: string, password: string } | null>{

        const response =  await this.userRepo.findOne({where: {username: email}});
        if(!response) return null;
        return {userName: response?.username , password: response?.password }
    }

}
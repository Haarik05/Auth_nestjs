import { Module } from "@nestjs/common";
import { UserService } from "./user.service";

import { user_data } from "./user.entity";
import {TypeOrmModule} from "@nestjs/typeorm";



@Module({
    imports: [TypeOrmModule.forFeature([user_data])],
    providers: [UserService],
    controllers: [],
    exports: [UserService],
})

export class UserModule{}
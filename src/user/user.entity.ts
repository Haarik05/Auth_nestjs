import {Column, Entity, PrimaryGeneratedColumn} from 'typeorm';


@Entity('user_data')
export class user_data{

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    username: string;

    @Column()
    password: string
}
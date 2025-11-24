import { Module } from '@nestjs/common';
import {TypeOrmModule} from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',       // or your XAMPP host
      port: 3306,
      username: 'root',        // default in phpMyAdmin
      password: '',            // default is empty
      database: 'user',      // your DB name
      autoLoadEntities: true,  // auto-load entities
      synchronize: true,       // auto-create tables (turn OFF in production)
    }),
    AuthModule,
    UserModule,
  ],

})
export class AppModule {}

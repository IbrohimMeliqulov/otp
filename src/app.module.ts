import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { VerificationModule } from './modules/verification/verification.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [UsersModule, VerificationModule, ConfigModule.forRoot({
    isGlobal: true
  })],
  controllers: [],
})
export class AppModule { }

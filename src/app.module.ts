import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { VerificationModule } from './modules/verification/verification.module';

@Module({
  imports: [UsersModule, VerificationModule],
  controllers: [],
})
export class AppModule { }

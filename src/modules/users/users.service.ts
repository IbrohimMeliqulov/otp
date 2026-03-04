import { Injectable } from '@nestjs/common';
import { RedisService } from 'src/redis/redis.service';

@Injectable()
export class UsersService {
    constructor(private redis: RedisService) { }


    async getOtpCode(email: string) {
        const otp = await this.redis.get(email)
        return {
            success: true,
            code: otp
        }
    }




    async sendCode(email: string) {
        let otp = Math.floor(Math.random() * 99999)
        await this.redis.set(email, otp)

        return {
            success: true,
            message: "Otp code sent"
        }
    }



    async delCode(email: string) {
        await this.redis.del(email)

        return {
            success: true,
            message: "Code deleted"
        }
    }
}

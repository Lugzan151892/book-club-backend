import { Module } from '@nestjs/common';
import { AuthService } from '@/modules/authorization/auth.service';
import { AuthController } from '@/modules/authorization/auth.controller';
import { PrismaModule } from '@/prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { GoogleStrategy } from '@/modules/authorization/google/google.strategy';

@Module({
  imports: [
    PrismaModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: { expiresIn: '15m' },
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, GoogleStrategy],
  exports: [AuthService],
})
export class AuthModule {}

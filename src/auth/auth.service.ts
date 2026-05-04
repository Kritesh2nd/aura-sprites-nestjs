import { Injectable, UnauthorizedException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { LoginDto, LoginResponseDto } from './dto/login.dto';
import { JwtPayload } from './jwt.strategy';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  login(dto: LoginDto): LoginResponseDto {
    const adminEmail = this.configService.get<string>('admin.email');
    const adminPassword = this.configService.get<string>('admin.password');

    // Plain-text comparison — password is stored in .env, not hashed in DB
    if (dto.email !== adminEmail || dto.password !== adminPassword) {
      this.logger.warn(`Failed login attempt for email: ${dto.email}`);
      throw new UnauthorizedException('Invalid email or password.');
    }

    const user = this.buildUserProfile();

    const payload: JwtPayload = {
      sub: adminEmail,
      email: adminEmail,
      role: this.configService.get<string>('admin.role') || 'Super Admin',
    };

    const accessToken = this.jwtService.sign(payload);

    this.logger.log(`Successful login for: ${dto.email}`);

    return {
      accessToken,
      user: {
        ...user,
        lastLogin: new Date().toISOString(),
      },
    };
  }

  getProfile(): Omit<LoginResponseDto['user'], 'lastLogin'> & {
    lastLogin: string;
  } {
    return {
      ...this.buildUserProfile(),
      lastLogin: new Date().toISOString(),
    };
  }

  private buildUserProfile() {
    return {
      name: this.configService.get<string>('admin.name') || '',
      title: this.configService.get<string>('admin.title') || '',
      email: this.configService.get<string>('admin.email') || '',
      phone: this.configService.get<string>('admin.phone') || '',
      avatar: null,
      initials: this.configService.get<string>('admin.initials') || '',
      role: this.configService.get<string>('admin.role') || '',
      timezone: this.configService.get<string>('admin.timezone') || '',
    };
  }
}

import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Request } from 'express';
import { instanceToPlain } from 'class-transformer';
import { ErrorResponseDto } from '@/common/dto/error-response.dto';
import { ApiResponseDto } from '@/common/dto/api-response.dto';
import { User } from '@/modules/users/entities/user.entity';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import {
  AuthResponseDto,
  AuthTokensDto,
  AuthUserDto,
} from './dto/auth-response.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

type AuthenticatedRequest = Request & { user: User };

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiCreatedResponse({ type: ApiResponseDto<AuthResponseDto> })
  @ApiBadRequestResponse({ type: ErrorResponseDto })
  async register(@Body() registerDto: RegisterDto) {
    return {
      message: 'User registered successfully',
      data: await this.authService.register(registerDto),
    };
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login and receive access and refresh tokens' })
  @ApiOkResponse({ type: ApiResponseDto<AuthResponseDto> })
  @ApiUnauthorizedResponse({ type: ErrorResponseDto })
  async login(@Body() loginDto: LoginDto) {
    return {
      message: 'Login successful',
      data: await this.authService.login(loginDto),
    };
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Rotate refresh token and receive new tokens' })
  @ApiOkResponse({ type: ApiResponseDto<AuthTokensDto> })
  @ApiUnauthorizedResponse({ type: ErrorResponseDto })
  async refresh(@Body() refreshTokenDto: RefreshTokenDto) {
    return {
      message: 'Token refreshed successfully',
      data: await this.authService.refresh(refreshTokenDto.refreshToken),
    };
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Logout current user and revoke refresh token' })
  @ApiOkResponse({ type: ApiResponseDto })
  @ApiUnauthorizedResponse({ type: ErrorResponseDto })
  async logout(@Req() request: AuthenticatedRequest) {
    return {
      message: 'Logout successful',
      data: await this.authService.logout(request.user.id),
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current authenticated user' })
  @ApiOkResponse({ type: ApiResponseDto<AuthUserDto> })
  @ApiUnauthorizedResponse({ type: ErrorResponseDto })
  me(@Req() request: AuthenticatedRequest) {
    return {
      message: 'Profile fetched successfully',
      data: instanceToPlain(request.user),
    };
  }
}

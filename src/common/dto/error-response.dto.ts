import { ApiProperty } from '@nestjs/swagger';

export class ErrorResponseDto {
  @ApiProperty({ example: false })
  success!: boolean;

  @ApiProperty({ example: 400 })
  statusCode!: number;

  @ApiProperty({ example: 'Bad Request' })
  error!: string;

  @ApiProperty({ example: ['email must be an email'] })
  message!: string | string[];

  @ApiProperty({ example: '2026-06-12T10:00:00.000Z' })
  timestamp!: string;

  @ApiProperty({ example: '/api/auth/register' })
  path!: string;
}

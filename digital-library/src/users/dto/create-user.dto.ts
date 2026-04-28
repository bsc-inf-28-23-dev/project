import { IsString, IsEmail, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateUserDto {

  @IsString()
  @IsNotEmpty()
  name: string | undefined;

  @IsEmail()
  email: string | undefined;

  @IsString()
  @IsOptional()
  role?: string;
}
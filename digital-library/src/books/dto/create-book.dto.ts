import { IsString, IsNumber, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateBookDto {

  @IsString()
  @IsNotEmpty()
  title: string | undefined;

  @IsString()
  @IsNotEmpty()
  author: string | undefined;

  @IsNumber()
  year: number | undefined;

  @IsString()
  @IsOptional()
  genre?: string;
}
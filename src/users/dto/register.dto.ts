import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class registerDto {
  @IsNotEmpty()
  @IsString()
  @IsEmail()
  email!: string;
  @IsNotEmpty()
  @IsString()
  password!: string;
  @IsNotEmpty()
  @IsString()
  name!: string;

  
  
}
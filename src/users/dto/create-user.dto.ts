import { IsEmail, IsIn, IsNotEmpty, IsString, Length } from 'class-validator';

export class CreateUserDto {

  @IsNotEmpty()
  @IsString()
  name: string;

  @IsNotEmpty()
  @IsString()
  @Length(10, 10, { message: 'The cedula must be exactly 10 digits long' }) 
  cedula: string;

  @IsNotEmpty()
  @IsString()
  username: string;

  @IsNotEmpty()
  @IsString()
  password: string;

  @IsIn(['admin', 'client', 'seller'])
  role: string;

  @IsNotEmpty()
  @IsEmail({}, { message: 'The email must be a valid email address' })
  email: string;
}
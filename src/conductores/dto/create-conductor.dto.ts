import { IsString, IsDateString, IsNotEmpty, Length } from 'class-validator';

export class CreateConductorDto {
  @IsString()
  @IsNotEmpty()
  @Length(3, 100)
  nombre: string;

  @IsString()
  @IsNotEmpty()
  @Length(8, 15)
  dni: string;

  @IsString()
  @IsNotEmpty()
  @Length(5, 20)
  licencia: string;

  @IsDateString()
  @IsNotEmpty()
  fechaNacimiento: string;
}
import { IsString, IsNumber, IsNotEmpty, Min, Max, Length } from 'class-validator';

export class CreateVehiculoDto {
  @IsString()
  @IsNotEmpty()
  @Length(5, 10)
  placa: string;

  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  marca: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 50)
  modelo: string;

  @IsNumber()
  @Min(1900)
  @Max(new Date().getFullYear() + 1)
  año: number;

  @IsNumber()
  @IsNotEmpty()
  conductorId: number;
}
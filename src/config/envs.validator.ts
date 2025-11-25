import { plainToInstance } from 'class-transformer';
import { IsNumber, IsString, validateSync } from 'class-validator';

class EnvironmentVariables {
  @IsString()
  HOST: string = 'localhost';

  @IsNumber()
  PORT: number = 3000;

  @IsString()
  DATABASE_URL: string = 'file:./dev.db';
}

export function validate(config: Record<string, unknown>) {
  const validatedConfig = plainToInstance(
    EnvironmentVariables,
    {
      HOST: process.env.HOST || 'localhost',
      PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
      DATABASE_URL: process.env.DATABASE_URL || 'file:./dev.db',
      ...config,
    },
    { enableImplicitConversion: true },
  );
  
  const errors = validateSync(validatedConfig, { skipMissingProperties: false });

  if (errors.length > 0) {
    const errorMessages = errors.map(error => 
      Object.values(error.constraints || {}).join(', ')
    ).join('; ');
    throw new Error(`Error de validación de variables de entorno: ${errorMessages}`);
  }
  
  return validatedConfig;
}

export const envVars = {
  HOST: process.env.HOST || 'localhost',
  PORT: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
  DATABASE_URL: process.env.DATABASE_URL || 'file:./dev.db',
};
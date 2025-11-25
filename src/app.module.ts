import { Module } from '@nestjs/common';
import { ConductoresModule } from './conductores/conductores.module';
import { VehiculosModule } from './vehiculos/vehiculos.module';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [PrismaModule, ConductoresModule, VehiculosModule],
  controllers: [], 
  providers: [],   
})
export class AppModule {}

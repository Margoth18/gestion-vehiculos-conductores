import { Module } from '@nestjs/common';
import { ConductoresModule } from './conductores/conductores.module';
import { VehiculosModule } from './vehiculos/vehiculos.module';

@Module({
  imports: [ConductoresModule, VehiculosModule],
  //controllers: [],
 // providers: [],
})
export class AppModule {}

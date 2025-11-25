import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe, ValidationPipe } from '@nestjs/common';
import { VehiculosService } from './vehiculos.service';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { IVehiculo } from './interfaces/vehiculo.interface';

@Controller('vehiculos')
export class VehiculosController {
  constructor(private readonly vehiculosService: VehiculosService) {}

  @Get()
  async findAll(): Promise<IVehiculo[]> {
    return this.vehiculosService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<IVehiculo> {
    return this.vehiculosService.findOne(id);
  }

  @Post()
  async create(@Body(ValidationPipe) createVehiculoDto: CreateVehiculoDto): Promise<IVehiculo> {
    return this.vehiculosService.create(createVehiculoDto);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateVehiculoDto: UpdateVehiculoDto,
  ): Promise<IVehiculo> {
    return this.vehiculosService.update(id, updateVehiculoDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.vehiculosService.remove(id);
  }
}
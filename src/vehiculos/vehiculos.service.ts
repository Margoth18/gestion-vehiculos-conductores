import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { IVehiculo } from './interfaces/vehiculo.interface';

@Injectable()
export class VehiculosService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<IVehiculo[]> {
    return this.prisma.vehiculo.findMany({
      include: {
        conductor: true,
      },
    });
  }

  async findOne(id: number): Promise<IVehiculo> {
    const vehiculo = await this.prisma.vehiculo.findUnique({
      where: { id },
      include: {
        conductor: true,
      },
    });

    if (!vehiculo) {
      throw new NotFoundException(`Vehículo con ID ${id} no encontrado`);
    }

    return vehiculo;
  }

  async create(createVehiculoDto: CreateVehiculoDto): Promise<IVehiculo> {
    // Verificar que el conductor existe
    const conductor = await this.prisma.conductor.findUnique({
      where: { id: createVehiculoDto.conductorId },
    });

    if (!conductor) {
      throw new BadRequestException(`Conductor con ID ${createVehiculoDto.conductorId} no encontrado`);
    }

    try {
      return await this.prisma.vehiculo.create({
        data: createVehiculoDto,
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException('La placa ya existe');
      }
      throw error;
    }
  }

  async update(id: number, updateVehiculoDto: UpdateVehiculoDto): Promise<IVehiculo> {
    try {
      return await this.prisma.vehiculo.update({
        where: { id },
        data: updateVehiculoDto,
      });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Vehículo con ID ${id} no encontrado`);
      }
      if (error.code === 'P2002') {
        throw new ConflictException('La placa ya existe');
      }
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.vehiculo.delete({
        where: { id },
      });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Vehículo con ID ${id} no encontrado`);
      }
      throw error;
    }
  }
}
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateConductorDto } from './dto/create-conductor.dto';
import { UpdateConductorDto } from './dto/update-conductor.dto';
import { IConductor } from './interfaces/conductor.interface';

@Injectable()
export class ConductoresService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<IConductor[]> {
    return this.prisma.conductor.findMany({
      include: {
        vehiculos: true,
      },
    });
  }

  async findOne(id: number): Promise<IConductor> {
    const conductor = await this.prisma.conductor.findUnique({
      where: { id },
      include: {
        vehiculos: true,
      },
    });

    if (!conductor) {
      throw new NotFoundException(`Conductor con ID ${id} no encontrado`);
    }

    return conductor;
  }

  async create(createConductorDto: CreateConductorDto): Promise<IConductor> {
    try {
      return await this.prisma.conductor.create({
        data: {
          ...createConductorDto,
          fechaNacimiento: new Date(createConductorDto.fechaNacimiento),
        },
      });
    } catch (error) {
      if (error.code === 'P2002') {
        throw new ConflictException('DNI o número de licencia ya existe');
      }
      throw error;
    }
  }

  async update(id: number, updateConductorDto: UpdateConductorDto): Promise<IConductor> {
    try {
      return await this.prisma.conductor.update({
        where: { id },
        data: {
          ...updateConductorDto,
          ...(updateConductorDto.fechaNacimiento && {
            fechaNacimiento: new Date(updateConductorDto.fechaNacimiento),
          }),
        },
      });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Conductor con ID ${id} no encontrado`);
      }
      if (error.code === 'P2002') {
        throw new ConflictException('DNI o número de licencia ya existe');
      }
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.conductor.delete({
        where: { id },
      });
    } catch (error) {
      if (error.code === 'P2025') {
        throw new NotFoundException(`Conductor con ID ${id} no encontrado`);
      }
      throw error;
    }
  }
}
import { Controller, Get, Post, Body, Put, Param, Delete, ParseIntPipe, ValidationPipe } from '@nestjs/common';
import { ConductoresService } from './conductores.service';
import { CreateConductorDto } from './dto/create-conductor.dto';
import { UpdateConductorDto } from './dto/update-conductor.dto';
import { IConductor } from './interfaces/conductor.interface';

@Controller('conductores')
export class ConductoresController {
  constructor(private readonly conductoresService: ConductoresService) {}

  @Get()
  async findAll(): Promise<IConductor[]> {
    return this.conductoresService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<IConductor> {
    return this.conductoresService.findOne(id);
  }

  @Post()
  async create(@Body(ValidationPipe) createConductorDto: CreateConductorDto): Promise<IConductor> {
    return this.conductoresService.create(createConductorDto);
  }

  @Put(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body(ValidationPipe) updateConductorDto: UpdateConductorDto,
  ): Promise<IConductor> {
    return this.conductoresService.update(id, updateConductorDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.conductoresService.remove(id);
  }
}
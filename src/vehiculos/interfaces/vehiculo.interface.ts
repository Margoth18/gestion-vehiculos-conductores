export interface IVehiculo {
  id: number;
  placa: string;
  marca: string;
  modelo: string;
  año: number;
  conductorId: number;
  createdAt: Date;
  updatedAt: Date;
}
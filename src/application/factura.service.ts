import { Injectable } from '@nestjs/common';
import { Factura, DetalleFactura } from '../domain/entities/factura.entity';
import {
  FacturaPrismaRepository,
  DetalleFacturaPrismaRepository,
} from '../infra/prisma/factura.repository';

@Injectable()
export class FacturaService {
  constructor(
    private readonly facturaRepo: FacturaPrismaRepository,
    private readonly detalleRepo: DetalleFacturaPrismaRepository,
  ) {}

  async createFactura(
    data: Partial<Factura>,
    detalles: Partial<DetalleFactura>[],
  ) {
    const factura = await this.facturaRepo.create(data);
    for (const d of detalles) {
      await this.detalleRepo.create({ ...d, facturaId: factura.id });
    }
    return this.facturaRepo.findById(factura.id!);
  }

  async getAll() {
    return this.facturaRepo.findAll();
  }

  async getById(id: number) {
    return this.facturaRepo.findById(id);
  }
}

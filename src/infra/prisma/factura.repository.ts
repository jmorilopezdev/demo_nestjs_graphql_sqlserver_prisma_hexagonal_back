import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import {
  IFacturaRepository,
  IDetalleFacturaRepository,
} from '../../domain/repositories/factura.repository';
import { Factura, DetalleFactura } from '../../domain/entities/factura.entity';

@Injectable()
export class FacturaPrismaRepository implements IFacturaRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(factura: Partial<Factura>): Promise<Factura> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const created = await this.prisma.factura.create({
      data: {
        numero: factura.numero!,
        fecha: factura.fecha!,
        total: factura.total!,
      },
    });
    return created as unknown as Factura;
  }

  async findAll(): Promise<Factura[]> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const items = await this.prisma.factura.findMany({
      include: { detalles: true },
    });
    return items as unknown as Factura[];
  }

  async findById(id: number): Promise<Factura | null> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const item = await this.prisma.factura.findUnique({
      where: { id },
      include: { detalles: true },
    });
    return item as unknown as Factura | null;
  }
}

@Injectable()
export class DetalleFacturaPrismaRepository implements IDetalleFacturaRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(detalle: Partial<DetalleFactura>): Promise<DetalleFactura> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const created = await this.prisma.detalleFactura.create({
      data: {
        facturaId: detalle.facturaId!,
        descripcion: detalle.descripcion!,
        cantidad: detalle.cantidad!,
        precio: detalle.precio!,
      },
    });
    return created as unknown as DetalleFactura;
  }

  async findByFacturaId(facturaId: number): Promise<DetalleFactura[]> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const items = await this.prisma.detalleFactura.findMany({
      where: { facturaId },
    });
    return items as unknown as DetalleFactura[];
  }
}

import { Factura, DetalleFactura } from '../entities/factura.entity';

export interface IFacturaRepository {
  create(factura: Partial<Factura>): Promise<Factura>;
  findAll(): Promise<Factura[]>;
  findById(id: number): Promise<Factura | null>;
}

export interface IDetalleFacturaRepository {
  create(detalle: Partial<DetalleFactura>): Promise<DetalleFactura>;
  findByFacturaId(facturaId: number): Promise<DetalleFactura[]>;
}

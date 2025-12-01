export class Factura {
  id?: number;
  numero: string;
  fecha: Date;
  total: number;
  detalles?: DetalleFactura[];
}

export class DetalleFactura {
  id?: number;
  facturaId?: number;
  descripcion: string;
  cantidad: number;
  precio: number;
}

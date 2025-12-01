import { Module } from '@nestjs/common';
import { FacturaResolver } from './factura.resolver';
import { FacturaService } from '../../application/factura.service';
import { PrismaModule } from '../../prisma/prisma.module';
import {
  FacturaPrismaRepository,
  DetalleFacturaPrismaRepository,
} from '../../infra/prisma/factura.repository';

@Module({
  imports: [PrismaModule],
  providers: [
    FacturaResolver,
    FacturaService,
    FacturaPrismaRepository,
    DetalleFacturaPrismaRepository,
  ],
})
export class FacturaModule {}

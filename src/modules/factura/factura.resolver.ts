import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { FacturaModel } from './dto/factura.model';
import { CreateFacturaInput } from './dto/create-factura.input';
import { FacturaService } from '../../application/factura.service';

@Resolver(() => FacturaModel)
export class FacturaResolver {
  constructor(private readonly facturaService: FacturaService) {}

  @Query(() => [FacturaModel])
  facturas() {
    return this.facturaService.getAll();
  }

  @Query(() => FacturaModel, { nullable: true })
  factura(@Args('id', { type: () => Int }) id: number) {
    return this.facturaService.getById(id);
  }

  @Mutation(() => FacturaModel)
  async createFactura(@Args('input') input: CreateFacturaInput) {
    const detalles =
      input.detalles?.map((d) => ({
        descripcion: d.descripcion,
        cantidad: d.cantidad,
        precio: d.precio,
      })) ?? [];

    const rest = {
      numero: input.numero,
      fecha: input.fecha,
      total: input.total,
    };

    return this.facturaService.createFactura(rest, detalles);
  }
}

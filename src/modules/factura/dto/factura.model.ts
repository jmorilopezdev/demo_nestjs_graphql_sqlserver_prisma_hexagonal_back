import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { DetalleFacturaModel } from './detalle.model';

@ObjectType()
export class FacturaModel {
  @Field(() => ID)
  id: number;

  @Field()
  numero: string;

  @Field()
  fecha: Date;

  @Field(() => Float)
  total: number;

  @Field(() => [DetalleFacturaModel], { nullable: true })
  detalles?: DetalleFacturaModel[];
}

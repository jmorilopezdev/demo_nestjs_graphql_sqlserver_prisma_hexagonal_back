import { InputType, Field, Float } from '@nestjs/graphql';
import { CreateDetalleInput } from './create-detalle.input';

@InputType()
export class CreateFacturaInput {
  @Field()
  numero: string;

  @Field()
  fecha: Date;

  @Field(() => Float)
  total: number;

  @Field(() => [CreateDetalleInput], { nullable: true })
  detalles?: CreateDetalleInput[];
}

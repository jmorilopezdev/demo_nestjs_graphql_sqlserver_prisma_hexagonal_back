import { InputType, Field, Int, Float } from '@nestjs/graphql';

@InputType()
export class CreateDetalleInput {
  @Field()
  descripcion: string;

  @Field(() => Int)
  cantidad: number;

  @Field(() => Float)
  precio: number;
}

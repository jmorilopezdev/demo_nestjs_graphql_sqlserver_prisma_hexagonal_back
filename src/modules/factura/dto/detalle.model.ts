import { ObjectType, Field, ID, Int, Float } from '@nestjs/graphql';

@ObjectType()
export class DetalleFacturaModel {
  @Field(() => ID)
  id: number;

  @Field()
  descripcion: string;

  @Field(() => Int)
  cantidad: number;

  @Field(() => Float)
  precio: number;
}

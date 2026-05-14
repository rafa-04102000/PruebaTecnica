import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PublicacionDocument = HydratedDocument<Publicacion>;

export enum EstadoPublicacion {
  ACTIVO = 'Activo',
  INACTIVO = 'Inactivo',
}

@Schema({
  timestamps: true,
})
export class Publicacion {
  @Prop({ required: true })
  titulo!: string;

  @Prop({ required: true })
  descripcion!: string;

  @Prop({ required: true })
  autor!: string;

  @Prop({ default: Date.now })
  fechaCreacion!: Date;

  @Prop({
    required: true,
    enum: EstadoPublicacion,
    default: EstadoPublicacion.ACTIVO,
  })
  estado!: EstadoPublicacion;
}

export const PublicacionSchema = SchemaFactory.createForClass(Publicacion);

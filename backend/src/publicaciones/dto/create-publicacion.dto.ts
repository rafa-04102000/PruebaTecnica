import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export enum EstadoPublicacion {
  ACTIVO = 'Activo',
  INACTIVO = 'Inactivo',
}

export class CreatePublicacionDto {
  @IsString()
  @IsNotEmpty()
  titulo!: string;

  @IsString()
  @IsNotEmpty()
  descripcion!: string;

  @IsString()
  @IsNotEmpty()
  autor!: string;

  @IsOptional()
  @IsDateString()
  fechaCreacion?: string;

  @IsEnum(EstadoPublicacion)
  estado!: EstadoPublicacion;
}

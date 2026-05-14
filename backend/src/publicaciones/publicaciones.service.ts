import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreatePublicacionDto } from './dto/create-publicacion.dto';
import { UpdatePublicacionDto } from './dto/update-publicacion.dto';
import { Publicacion, PublicacionDocument } from './schemas/publicacion.schema';

@Injectable()
export class PublicacionesService {
  constructor(
    @InjectModel(Publicacion.name)
    private readonly publicacionModel: Model<PublicacionDocument>,
  ) {}

  async create(createPublicacionDto: CreatePublicacionDto) {
    try {
      const nuevaPublicacion = new this.publicacionModel(createPublicacionDto);
      await nuevaPublicacion.save();

      return {
        message: 'Publicación creada correctamente',
      };
    } catch (error) {
      throw new InternalServerErrorException(
        'No se pudo crear la publicación. Intente nuevamente.',
      );
    }
  }

  async findAll() {
    return this.publicacionModel.find().exec();
  }

  async findOne(id: string) {
    const publicacion = await this.publicacionModel.findById(id).exec();

    if (!publicacion) {
      throw new NotFoundException(`No se encontró la publicación con id ${id}`);
    }

    return publicacion;
  }

  async update(id: string, updatePublicacionDto: UpdatePublicacionDto) {
    try {
      const publicacionActualizada = await this.publicacionModel
        .findByIdAndUpdate(id, updatePublicacionDto, {
          new: true,
        })
        .exec();

      if (!publicacionActualizada) {
        throw new NotFoundException(
          `No se encontró la publicación con id ${id}`,
        );
      }

      return {
        message: 'Publicación actualizada correctamente',
      };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }

      throw new InternalServerErrorException(
        'No se pudo actualizar la publicación. Intente nuevamente.',
      );
    }
  }

  async remove(id: string) {
    const publicacionEliminada = await this.publicacionModel
      .findByIdAndDelete(id)
      .exec();

    if (!publicacionEliminada) {
      throw new NotFoundException(`No se encontró la publicación con id ${id}`);
    }

    return {
      message: 'Publicación eliminada correctamente',
      publicacion: publicacionEliminada,
    };
  }
}

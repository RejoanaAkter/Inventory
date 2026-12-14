import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VariationType } from './entities/variation-type.entity';
import { Variation } from './entities/variation.entity';
import { CreateVariationTypeDto } from './dto/create-variation-type.dto';
import { UpdateVariationTypeDto } from './dto/update-variation-type.dto';
import { CreateVariationItemDto } from './dto/create-variation-item.dto';

@Injectable()
export class VariationsService {
  constructor(
    @InjectRepository(VariationType)
    private variationTypeRepo: Repository<VariationType>,
    @InjectRepository(Variation)
    private variationRepo: Repository<Variation>,
  ) {}

  async createType(dto: CreateVariationTypeDto): Promise<VariationType> {
    const exists = await this.variationTypeRepo.findOne({
      where: { name: dto.name },
    });
    if (exists) {
      throw new ConflictException(`Variation type "${dto.name}" already exists`);
    }

    const type = this.variationTypeRepo.create({
      name: dto.name,
      variations: (dto.variations || []).map((v) => ({
        name: v.name,
        image: v.image ?? null,
      })),
    });

    return await this.variationTypeRepo.save(type);
  }

  async findAllTypes(): Promise<VariationType[]> {
    return await this.variationTypeRepo.find({
      relations: { variations: true },
      order: { id: 'ASC' },
    });
  }

  async findOneType(id: number): Promise<VariationType> {
    const type = await this.variationTypeRepo.findOne({
      where: { id },
      relations: { variations: true },
    });
    if (!type) throw new NotFoundException(`Variation type ${id} not found`);
    return type;
  }

  async updateType(
    id: number,
    dto: UpdateVariationTypeDto,
  ): Promise<VariationType> {
    const type = await this.findOneType(id);

    if (dto.name) type.name = dto.name;

    if (dto.variations) {
      await this.variationRepo.delete({ typeId: id });
      type.variations = dto.variations.map((v) =>
        this.variationRepo.create({
          name: v.name,
          image: v.image ?? null,
          typeId: id,
        }),
      );
    }

    return await this.variationTypeRepo.save(type);
  }

  async removeType(id: number): Promise<void> {
    const type = await this.findOneType(id);
    await this.variationTypeRepo.remove(type);
  }

  async addItem(
    typeId: number,
    item: CreateVariationItemDto,
  ): Promise<Variation> {
    const type = await this.findOneType(typeId);
    const variation = this.variationRepo.create({
      name: item.name,
      image: item.image ?? null,
      type,
      typeId: type.id,
    });
    return await this.variationRepo.save(variation);
  }

  async removeItem(id: number): Promise<void> {
    const variation = await this.variationRepo.findOne({ where: { id } });
    if (!variation) throw new NotFoundException(`Variation ${id} not found`);
    await this.variationRepo.remove(variation);
  }
}
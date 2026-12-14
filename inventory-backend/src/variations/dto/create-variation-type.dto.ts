import {
  IsString,
  IsArray,
  IsOptional,
  ValidateNested,
  MaxLength,
} from 'class-validator';
import { Type } from 'class-transformer';

export class VariationItemDto {
  @IsString()
  @MaxLength(100)
  name!: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  image?: string;
}

export class CreateVariationTypeDto {
  @IsString()
  @MaxLength(100)
  name!: string; // "color"

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => VariationItemDto)
  variations?: VariationItemDto[]; // [{ name: "black", image: "url" }, { name: "pink", image: "url" }]
}
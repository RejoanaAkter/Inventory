/* eslint-disable prettier/prettier */

import { IsString, IsOptional, IsBoolean, MaxLength, IsUrl, ValidationOptions } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @MaxLength(100)
  name!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsUrl()
  image?: string;

  @IsOptional()
  @IsUrl()
  icon?: string;

  @IsOptional()
  @IsBoolean({
    message: 'isActive must be a boolean value'
  } as ValidationOptions)
  isActive?: boolean;
}
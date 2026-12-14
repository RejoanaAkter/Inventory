import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { VariationsService } from './variations.service';
import { CreateVariationTypeDto } from './dto/create-variation-type.dto';
import { UpdateVariationTypeDto } from './dto/update-variation-type.dto';
import { CreateVariationItemDto } from './dto/create-variation-item.dto';

@Controller('variations')
export class VariationsController {
  constructor(private readonly variationsService: VariationsService) {}

  // POST /variations  -> create type + values
  @Post()
  createType(@Body() dto: CreateVariationTypeDto) {
    return this.variationsService.createType(dto);
  }

  // GET /variations -> all types with values
  @Get()
  findAllTypes() {
    return this.variationsService.findAllTypes();
  }

  // GET /variations/:id -> one type
  @Get(':id')
  findOneType(@Param('id') id: string) {
    return this.variationsService.findOneType(+id);
  }

  // PATCH /variations/:id -> update type
  @Patch(':id')
  updateType(@Param('id') id: string, @Body() dto: UpdateVariationTypeDto) {
    return this.variationsService.updateType(+id, dto);
  }

  // DELETE /variations/:id -> delete type (and its values)
  @Delete(':id')
  removeType(@Param('id') id: string) {
    return this.variationsService.removeType(+id);
  }

  // POST /variations/:id/items -> add a single value
  @Post(':id/items')
  addItem(@Param('id') id: string, @Body() item: CreateVariationItemDto) {
    return this.variationsService.addItem(+id, item);
  }

  // DELETE /variations/items/:id -> delete a single value
  @Delete('items/:id')
  removeItem(@Param('id') id: string) {
    return this.variationsService.removeItem(+id);
  }
}
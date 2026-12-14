import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VariationsService } from './variations.service';
import { VariationsController } from './variations.controller';
import { Variation } from './entities/variation.entity';
import { VariationType } from './entities/variation-type.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Variation, VariationType])],
  controllers: [VariationsController],
  providers: [VariationsService],
})
export class VariationsModule {}
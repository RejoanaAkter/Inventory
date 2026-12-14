import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Variation } from './variation.entity';

@Entity('variation_types')
export class VariationType {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100, unique: true })
  name!: string; // "color", "weight"

  @OneToMany(() => Variation, (variation) => variation.type, {
    cascade: true,
  })
  variations!: Variation[];
}
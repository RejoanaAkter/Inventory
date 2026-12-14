import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { VariationType } from './variation-type.entity';

@Entity('variations')
export class Variation {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 100 })
  name!: string; // "black", "pink", "560ml"

  @Column({ type: 'varchar', length: 500, nullable: true })
  image!: string | null;

  @ManyToOne(() => VariationType, (type) => type.variations, {
    onDelete: 'CASCADE',
    eager: true,
  })
  @JoinColumn({ name: 'typeId' })
  type!: VariationType;

  @Column({ nullable: true })
  typeId!: number | null;
}
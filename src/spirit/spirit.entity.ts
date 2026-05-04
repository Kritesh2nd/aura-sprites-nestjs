import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('spirit')
export class SpiritEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 150 })
  name: string;

  @Column({ name: 'short_name', type: 'varchar', length: 50 })
  shortName: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 100 })
  slug: string;

  @Column({ type: 'varchar', length: 255 })
  tagline: string;

  @Column({ type: 'text' })
  story: string;

  @Column({ type: 'varchar', length: 100 })
  origin: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  abv: number;

  @Column({ type: 'varchar', length: 20, default: '#FFFFFF' })
  color: string;

  @Column({ name: 'accent_color', type: 'varchar', length: 20, default: '#0EA5E9' })
  accentColor: string;

  @Column({ name: 'bottle_gradient', type: 'varchar', length: 255, nullable: true })
  bottleGradient: string;

  @Column({ name: 'glow_color', type: 'varchar', length: 60, nullable: true })
  glowColor: string;

  // Stored as Postgres text[] array
  @Column({ name: 'tasting_notes', type: 'text', array: true, default: '{}' })
  tastingNotes: string[];

  // Stored as JSONB for the nested FlavorProfile object
  @Column({
    name: 'flavor_profile',
    type: 'jsonb',
    default: () => "'{\"nose\":\"\",\"palate\":\"\",\"finish\":\"\"}'",
  })
  flavorProfile: {
    nose: string;
    palate: string;
    finish: string;
  };

  @Column({ name: 'what_makes_it_different', type: 'text' })
  whatMakesItDifferent: string;

  @Column({ type: 'text', array: true, default: '{}' })
  awards: string[];

  @Column({ name: 'serving_suggestion', type: 'text', nullable: true })
  servingSuggestion: string;

  @Column({ name: 'pairs_with', type: 'text', array: true, default: '{}' })
  pairsWith: string[];

  @Column({ name: 'visual_emoji', type: 'varchar', length: 10, nullable: true })
  visualEmoji: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  badge: string;

  @Column({ type: 'boolean', default: true })
  visible: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}

import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Project } from '../../project/entities/project.entity';

@Entity()
export class Plot {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  category: string; // investment / residential

  @Column()
  plotSize: string;

  @Column()
  price: number;

  @Column("text")
  amenities: string;

  @Column({ nullable: true })
  image: string;

  @Column()
  status: string; // available / sold

  @ManyToOne(() => Project, project => project.plots, {
    onDelete: 'CASCADE'
  })
  project: Project;

// @Column({ nullable: true })
// image: string;

}

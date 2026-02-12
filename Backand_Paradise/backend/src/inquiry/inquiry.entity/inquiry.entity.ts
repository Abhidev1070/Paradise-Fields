import { Plot } from 'src/plot/plot.entity/plot.entity';
import { Project } from 'src/project/entities/project.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';


@Entity()
export class Inquiry {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  phone: string;

  @Column()
  email: string;

  @Column("text")
  message: string;

  // relation project
  @ManyToOne(() => Project, { nullable: true })
  project: Project;

  // relation plot
  @ManyToOne(() => Plot, { nullable: true })
  plot: Plot;
}

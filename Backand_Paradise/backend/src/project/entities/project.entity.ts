import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Plot } from '../../plot/plot.entity/plot.entity';

@Entity()
export class Project {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  location: string;

  @Column('text')
  description: string;

  @OneToMany(() => Plot, plot => plot.project)
plots: Plot[];

@Column({ nullable: true })
image: string;

}

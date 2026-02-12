import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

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
}

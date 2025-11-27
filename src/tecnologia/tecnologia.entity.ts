import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tecnologias')
export class Tecnologia {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;
}

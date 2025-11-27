import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('tecnologias')
export class Tecnologia {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column()
    nombreMascota: string;

    @Column()
    especie: string;
    
    @Column()
    edad: number;

    @Column()
    nombreDueno: string;

    @Column()
    telefonoContacto: number;

    @Column()
    fechaConsulta: Date;

    @Column()
    motivoConsulta: string;

    @Column()
    costoConsulta: number;

    @Column()
    estado: string;
}

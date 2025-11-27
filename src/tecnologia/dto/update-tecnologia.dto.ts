import { IsDate, IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateTecnologiaDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsString()
    nombreMascota: string;

    @IsString()
    especie: string;
    
    @IsNumber()
    edad: number;

    @IsString()
    nombreDueno: string;

    @IsNumber()
    telefonoContacto: number;

    @IsDate()
    fechaConsulta: Date;

    @IsString()
    motivoConsulta: string;

    @IsNumber()
    costoConsulta: number;

    @IsString()
    estado: string;
}

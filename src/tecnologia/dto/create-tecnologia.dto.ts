import { IsString } from 'class-validator';

export class CreateTecnologiaDto {
    @IsString()
    name: string;
}

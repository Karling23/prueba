import { IsOptional, IsString } from 'class-validator';

export class UpdateTecnologiaDto {
    @IsString()
    @IsOptional()
    name?: string;
}

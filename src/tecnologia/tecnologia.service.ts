import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tecnologia } from './tecnologia.entity';
import { CreateTecnologiaDto } from './dto/create-tecnologia.dto';
import { UpdateTecnologiaDto } from './dto/update-tecnologia.dto';

@Injectable()
export class TecnologiasService {
    constructor(
        @InjectRepository(Tecnologia)
        private readonly tecnologiaRepository: Repository<Tecnologia>,
    ) {}

    create(createTecnologiaDto: CreateTecnologiaDto) {
        const tecnologia = this.tecnologiaRepository.create(createTecnologiaDto);
        return this.tecnologiaRepository.save(tecnologia);
    }

    findAll() {
        return this.tecnologiaRepository.find();
    }

    findOne(id: string) {
        return this.tecnologiaRepository.findOne({ where: { id } });
    }

    async update(id: string, updateTecnologiaDto: UpdateTecnologiaDto) {
        const tecnologia = await this.tecnologiaRepository.findOne({ where: { id } });
        if (!tecnologia) return null;
        Object.assign(tecnologia, updateTecnologiaDto);
        return this.tecnologiaRepository.save(tecnologia);
    }

    async remove(id: string) {
        const tecnologia = await this.tecnologiaRepository.findOne({ where: { id } });
        if (!tecnologia) return null;
        return this.tecnologiaRepository.remove(tecnologia);
    }
}

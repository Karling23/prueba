import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TecnologiasService } from './tecnologia.service';
import { TecnologiasController } from './tecnologia.controller';
import { Tecnologia } from './tecnologia.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Tecnologia])],
  controllers: [TecnologiasController],
  providers: [TecnologiasService],
})
export class TecnologiasModule {}

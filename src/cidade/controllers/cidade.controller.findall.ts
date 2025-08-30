import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { CidadeServiceFindall } from '../dto/service/cidade.service.findall';


@Controller('/cidade')
export class CidadeControllerFindAll {

  constructor(private readonly cidadeServiceFindAll: CidadeServiceFindall){} // injeta o serviço

  @HttpCode(HttpStatus.OK)
  @Get('/listar')
  findAll(){
    return this.cidadeServiceFindAll.findAll();
  }
}
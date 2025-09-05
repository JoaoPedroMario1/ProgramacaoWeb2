import { Controller, Get, HttpCode, HttpStatus } from '@nestjs/common';
import { CidadeServiceFindall } from '../dto/service/cidade.service.findall';
import { ROTA } from 'src/commons/constants/url.sistema';


@Controller(ROTA.CIDADE.BASE)
export class CidadeControllerFindAll {

  constructor(private readonly cidadeServiceFindAll: CidadeServiceFindall){} // injeta o serviço

  @HttpCode(HttpStatus.OK)
  @Get(ROTA.CIDADE.LIST)
  findAll(){
    return this.cidadeServiceFindAll.findAll();
  }
}
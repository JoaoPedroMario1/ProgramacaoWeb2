import { Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe } from '@nestjs/common';
import { CidadeServiceFindOne } from '../dto/service/cidade.service.findone';
import { ROTA } from 'src/commons/constants/url.sistema';



@Controller(ROTA.CIDADE.BASE)

export class CidadeControllerFindOne {

  constructor(private readonly cidadeServiceFindOne: CidadeServiceFindOne){}

  @HttpCode(HttpStatus.OK)
  @Get(ROTA.CIDADE.POR_ID)
  findOne(@Param('id', ParseIntPipe) id:number){
    const cidade = this.cidadeServiceFindOne.findOne(+id);
    return cidade;
  }
}
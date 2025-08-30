import { Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe } from '@nestjs/common';
import { CidadeServiceFindOne } from '../dto/service/cidade.service.findone';



@Controller('/cidade')

export class CidadeControllerFindOne {

  constructor(private readonly cidadeServiceFindOne: CidadeServiceFindOne){}

  @HttpCode(HttpStatus.OK)
  @Get('/listar/:id')
  findOne(@Param('id', ParseIntPipe) id:number){
    const cidade = this.cidadeServiceFindOne.findOne(+id);
    return cidade;
  }
}
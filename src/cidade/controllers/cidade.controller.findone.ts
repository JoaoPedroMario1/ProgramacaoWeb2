import { Controller, Get, HttpCode, HttpStatus, Param } from '@nestjs/common';
import { CidadeServiceFindOne } from '../dto/service/cidade.service.findone';



@Controller('/cidade')

export class CidadeControllerFindOne {

constructor(private readolny CidadeServiceFindOne: CidadeServiceFindOne){}

  @HttpCode(HttpStatus.OK)
  @Get('/listar/:id')
  findOne(@Param('id') id:string){
    const cidade = this.cidadeServiceFindOne.findOne(+id);
  }
} 
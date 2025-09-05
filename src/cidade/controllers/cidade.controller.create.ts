import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CidadeRequest } from '../dto/request/cidade.request';
import { ConverterCidade } from '../dto/converter/cidade.converter';
import { CidadeServiceCreate } from '../dto/service/cidade.service.create';
import { tabelaCidade } from '../dto/service/tabela.service';
import { ROTA } from 'src/commons/constants/url.sistema';

@Controller(ROTA.CIDADE.BASE) //sempre por rota base no controller
export class CidadeControllerCreate {

  constructor(private readonly cidadeServiceCreate: CidadeServiceCreate){}

  @HttpCode(HttpStatus.CREATED)
  @Post(ROTA.CIDADE.CREATE)//POE A ROTA REFERENTE AO QUE VAI FAZER
  create(@Body() cidadeRequest:CidadeRequest){
    const response = this.cidadeServiceCreate.create(cidadeRequest);

    return response;
  }
}
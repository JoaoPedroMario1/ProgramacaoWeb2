import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { CidadeRequest } from '../dto/request/cidade.request';
import { ConverterCidade } from '../dto/converter/cidade.converter';
import { CidadeServiceCreate } from '../dto/service/cidade.service.create';
import { tabelaCidade } from '../dto/service/tabela.service';

@Controller('/cidade')
export class CidadeControllerCreate {

  constructor(private readonly cidadeServiceCreate: CidadeServiceCreate){}

  @HttpCode(HttpStatus.CREATED)
  @Post('/criar')
  create(@Body() cidadeRequest:CidadeRequest){
    const response = this.cidadeServiceCreate.create(cidadeRequest);

    return response;
  }
}
import { Body, Controller, HttpCode, HttpStatus, Param, Put } from "@nestjs/common";
import { CidadeRequest } from "../dto/request/cidade.request";
import { ConverterCidade } from "../dto/converter/cidade.converter";
import { CidadeServiceUpdate } from "../dto/service/cidade.service.update";
import { ROTA } from "src/commons/constants/url.sistema";

@Controller(ROTA.CIDADE.BASE)
export class CidadeControllerUpdate {
  constructor( private readonly cidadeServiceUpdate: CidadeServiceUpdate){}

  @HttpCode(HttpStatus.OK)
  @Put(ROTA.CIDADE.ATUALIZAR)
  update(@Param('id') id:number, @Body() cidadeRequest: CidadeRequest){
    console.log("recebendo o id" + id);
    const response = this.cidadeServiceUpdate.update(id, cidadeRequest);

    return response;
  }
}
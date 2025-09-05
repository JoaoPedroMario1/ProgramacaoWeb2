import { Controller, Delete, HttpCode, HttpStatus, Param, ParseIntPipe, Post } from "@nestjs/common";
import { CidadeServiceRemove } from "../dto/service/cidade.service.remove";
import { ROTA } from "src/commons/constants/url.sistema";

@Controller(ROTA.CIDADE.BASE)
export class CidadeControllerRemove{
    constructor(private readonly cidadeServiceRemove: CidadeServiceRemove){}

    @HttpCode(HttpStatus.OK)
    @Delete(ROTA.CIDADE.EXCLUIR)
    remove(@Param('id', ParseIntPipe) id: number){
        return this.cidadeServiceRemove.remove(id)
    }
}
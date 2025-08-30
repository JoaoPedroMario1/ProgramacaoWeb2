import { Controller, Delete, HttpCode, HttpStatus, Param, Post } from "@nestjs/common";
import { CidadeServiceRemove } from "../dto/service/cidade.service.remove";

@Controller('/remove')
export class CidadeControllerRemove{
    constructor(private readonly cidadeServiceRemove: CidadeServiceRemove){}

    @HttpCode(HttpStatus.OK)
    @Delete('/remover:id')
    remove(@Param('id') id: string){
        return this.cidadeServiceRemove.remove(id)
    }
}
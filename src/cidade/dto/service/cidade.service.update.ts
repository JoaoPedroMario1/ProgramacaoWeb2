import { Injectable } from "@nestjs/common";
import { CidadeRequest } from "../request/cidade.request";
import { ConverterCidade } from "../converter/cidade.converter";
import { cidadeRequest } from "../response/cidade.response";

@Injectable()
export class CidadeServiceUpdate{
    constructor(){}

    update(id:string, CidadeRequest: CidadeRequest){
        const cidade = ConverterCidade.toCidade(CidadeRequest);
        const cidadeResponse = ConverterCidade.toCidadeResponse(cidade);
        return cidadeResponse;
    }
}
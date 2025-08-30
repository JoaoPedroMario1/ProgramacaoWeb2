import { Injectable } from "@nestjs/common";
import { CidadeRequest } from "../request/cidade.request";
import { ConverterCidade } from "../converter/cidade.converter";


@Injectable()
export class CidadeServiceCreate{
    constructor(){}

    create(cidadeRequest: CidadeRequest){
        const cidade = ConverterCidade.toCidade(cidadeRequest);
        const cidadeResponse = ConverterCidade.toCidadeResponse(cidade);

        return cidadeResponse;
    }
    
}
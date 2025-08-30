import { Injectable } from "@nestjs/common";
import { CidadeRequest } from "../request/cidade.request";
import { ConverterCidade } from "../converter/cidade.converter";
import { cidadeRequest } from "../response/cidade.response";
import { tabelaCidade } from "./tabela.service";

@Injectable()
export class CidadeServiceUpdate{

    private cidades = tabelaCidade;

    constructor(){}

    update(id:number, CidadeRequest: CidadeRequest){
        const cidade = ConverterCidade.toCidade(CidadeRequest);
        const cidadeIndex = this.cidades.findIndex((c) => c.idCidade === id ); // para achar posição
        const cidadeCadastrada = this.cidades[cidadeIndex];
        this.cidades[cidadeIndex] = { // altera a informação na cidade no lugar certo
            ...cidadeCadastrada,
            ...cidade,
        }
        const cidadeResponse = ConverterCidade.toCidadeResponse(this.cidades[cidadeIndex]);
        return cidadeResponse;
    }
}
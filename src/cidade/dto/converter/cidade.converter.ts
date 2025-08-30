import { Cidade } from "src/cidade/entity/cidade.entity";
import { CidadeRequest } from "../request/cidade.request";

export class ConverterCidade{

  static toCidade(cidadeRequest: CidadeRequest){
     const cidade = new Cidade(); 

     if(cidadeRequest.idCidade != null){
     cidade.idCidade = cidadeRequest.idCidade;
     }
     cidade.codCidade = cidadeRequest.codCidade;
     cidade.nomeCidade = cidadeRequest.nomeCidade;

     return cidadeRequest;
  }

  static toCidadeResponse(cidade: Cidade){
    const cidadeResponse = new CidadeRequest();
    cidadeResponse.codCidade = cidade.codCidade;
    cidadeResponse.nomeCidade = cidade.nomeCidade;

    return cidadeResponse
  }
}
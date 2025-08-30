import { Injectable } from "@nestjs/common";

@Injectable()
export class CidadeServiceRemove {
    constructor(){}

    remove(id:string){
        return 'Cidade com id ' + id + ' foi removida'; 
    }
}
import { Module } from '@nestjs/common';
import { CidadeControllerFindAll } from './controllers/cidade.controller.findall';
import { CidadeControllerFindOne } from './controllers/cidade.controller.findone';
import { CidadeControllerCreate } from './controllers/cidade.controller.create';
import { CidadeControllerUpdate } from './controllers/cidade.controller.update';
import { CidadeServiceCreate } from './dto/service/cidade.service.create';
import { CidadeServiceUpdate } from './dto/service/cidade.service.update';
import { CidadeServiceRemove } from './dto/service/cidade.service.remove';
import { CidadeServiceFindall } from './dto/service/cidade.service.findall';
import { CidadeServiceFindOne } from './dto/service/cidade.service.findone';


const cidadeControllers = [
  CidadeControllerFindAll, 
  CidadeControllerFindOne, 
  CidadeControllerCreate,
  CidadeControllerUpdate
]
const cidadeServices = [
  CidadeServiceCreate,
  CidadeServiceUpdate,
  CidadeServiceRemove,
  CidadeServiceFindall,
  CidadeServiceFindOne,
]
@Module({
  imports:[],
  controllers: [
    ...cidadeControllers,
              ],
    providers:[
    ...cidadeServices
  ],
    exports: [
    ...cidadeServices
  ]
})
export class CidadeModule {}

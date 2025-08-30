import { Module } from '@nestjs/common';
import { CidadeModule } from 'src/cidade/cidade.module';


@Module({
  imports: [CidadeModule],
  controllers: [],
  providers: [],
})
export class AppModule {}

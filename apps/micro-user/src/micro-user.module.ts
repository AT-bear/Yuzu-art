import { Module } from '@nestjs/common';
import { MicroUserController } from './micro-user.controller';
import { MicroUserService } from './micro-user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MicroUserEntity } from './micro-user.entity';
import { mysqlOptions } from './micro-user.mysql';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PaginationService } from '@libs/common/pagination/services/pagination.service';

@Module({
  imports: [
    ConfigModule.forRoot({isGlobal:true}),
    TypeOrmModule.forFeature([MicroUserEntity]),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (ConfigService: ConfigService) => mysqlOptions(ConfigService),
      inject: [ConfigService],
    }),
  ],
  controllers: [MicroUserController],
  providers: [MicroUserService,PaginationService],
})
export class MicroUserModule {}

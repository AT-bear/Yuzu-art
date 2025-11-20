import { MysqlConnectionOptions } from 'typeorm/driver/mysql/MysqlConnectionOptions';
import { ConfigService } from '@nestjs/config';

export const mysqlOptions = (ConfigService: ConfigService): MysqlConnectionOptions => ({
  type: 'mysql',
  host: ConfigService.get('DB_HOST'),
  port: ConfigService.get('DB_PORT'),
  username: ConfigService.get('DB_USERNAME'),
  password: ConfigService.get('DB_PASSWORD'),
  database: ConfigService.get('DB_DATABASE'),
  entities: [__dirname + '/**/*.entity{.ts,.js}'], // 实体类路径（自动加载所有.entity.ts文件）
  synchronize: ConfigService.get('NODE_ENV') === 'development', // 开发环境：自动同步实体到数据库表（生产环境禁用！）
  logging: ConfigService.get('NODE_ENV') === 'development', // 打印SQL日志（开发环境可选）
});

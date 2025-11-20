<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

┌─────────────────┐      ┌─────────────────┐      ┌─────────────────┐
│   客户端        │───→──│  API Gateway    │───→──│  服务发现       │
└─────────────────┘      └────────┬────────┘      └────────┬────────┘
│                         │
┌──────────────┼──────────────┐          │
▼              ▼              ▼          │
┌─────────────┐ ┌─────────────┐ ┌─────────────┐  │
│  用户服务   │ │  订单服务   │ │  支付服务   │◄─┘
│（独立仓库） │ │（独立仓库） │ │（独立仓库） │
└──────┬──────┘ └──────┬──────┘ └──────┬──────┘
│               │               │
└───────────────┼───────────────┘
▼
┌─────────────┐
│ 共享库(npm) │
│（proto/工具）│
└─────────────┘

## 项目结构
tao-yan-kitchen-grpc/
├── 📁 proto/                          # Protobuf 定义文件
│   ├── 📁 auth/                       # 认证服务协议
│   │   ├── auth.proto
│   │   └── user.proto
│   ├── 📁 order/                      # 订单服务协议  
│   │   ├── order.proto
│   │   └── payment.proto
│   ├── 📁 product/                    # 产品服务协议
│   │   └── product.proto
│   ├── 📁 common/                     # 通用消息定义
│   │   ├── common.proto
│   │   ├── error.proto
│   │   └── pagination.proto
│   └── generate-ts.sh                 # 生成 TypeScript 代码的脚本
├── 📁 apps/                           # 微服务应用
│   ├── 📁 auth-service/               # 认证服务
│   │   ├── src/
│   │   │   ├── main.ts                # gRPC 服务入口
│   │   │   ├── app.module.ts
│   │   │   ├── 📁 auth/               # 认证模块
│   │   │   │   ├── auth.controller.ts
│   │   │   │   ├── auth.service.ts
│   │   │   │   ├── auth.module.ts
│   │   │   │   ├── 📁 guards/
│   │   │   │   │   └── grpc-auth.guard.ts
│   │   │   │   ├── 📁 interfaces/
│   │   │   │   │   └── auth.interface.ts
│   │   │   │   └── 📁 dto/
│   │   │   │       ├── login.dto.ts
│   │   │   │       └── register.dto.ts
│   │   │   ├── 📁 user/               # 用户模块
│   │   │   │   ├── user.controller.ts
│   │   │   │   ├── user.service.ts
│   │   │   │   ├── user.module.ts
│   │   │   │   ├── 📁 entities/
│   │   │   │   │   └── user.entity.ts
│   │   │   │   └── 📁 repositories/
│   │   │   │       └── user.repository.ts
│   │   │   ├── 📁 database/           # 数据库模块
│   │   │   │   ├── database.module.ts
│   │   │   │   └── database.service.ts
│   │   │   ├── 📁 config/             # 配置模块
│   │   │   │   ├── config.module.ts
│   │   │   │   ├── config.service.ts
│   │   │   │   └── 📁 schemas/
│   │   │   │       └── app-config.schema.ts
│   │   │   └── 📁 common/             # 通用模块
│   │   │       ├── 📁 filters/
│   │   │       │   └── grpc-exception.filter.ts
│   │   │       ├── 📁 interceptors/
│   │   │       │   └── logging.interceptor.ts
│   │   │       └── 📁 decorators/
│   │   │           └── grpc-metadata.decorator.ts
│   │   ├── test/
│   │   │   ├── app.e2e-spec.ts
│   │   │   ├── auth.controller.spec.ts
│   │   │   └── user.controller.spec.ts
│   │   ├── Dockerfile
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── nest-cli.json
│   ├── 📁 order-service/              # 订单服务
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── 📁 order/
│   │   │   │   ├── order.controller.ts
│   │   │   │   ├── order.service.ts
│   │   │   │   ├── order.module.ts
│   │   │   │   ├── 📁 entities/
│   │   │   │   │   └── order.entity.ts
│   │   │   │   └── 📁 dto/
│   │   │   │       └── create-order.dto.ts
│   │   │   ├── 📁 payment/
│   │   │   │   ├── payment.controller.ts
│   │   │   │   ├── payment.service.ts
│   │   │   │   └── payment.module.ts
│   │   │   └── 📁 common/
│   │   │       └── ...
│   │   ├── test/
│   │   ├── Dockerfile
│   │   └── package.json
│   ├── 📁 product-service/            # 产品服务
│   │   ├── src/
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── 📁 product/
│   │   │   │   ├── product.controller.ts
│   │   │   │   ├── product.service.ts
│   │   │   │   ├── product.module.ts
│   │   │   │   ├── 📁 entities/
│   │   │   │   │   └── product.entity.ts
│   │   │   │   └── 📁 dto/
│   │   │   │       └── create-product.dto.ts
│   │   │   └── 📁 category/
│   │   │       ├── category.controller.ts
│   │   │       ├── category.service.ts
│   │   │       └── category.module.ts
│   │   ├── test/
│   │   ├── Dockerfile
│   │   └── package.json
│   └── 📁 api-gateway/                # API 网关（对外提供 HTTP，内部 gRPC）
│       ├── src/
│       │   ├── main.ts
│       │   ├── app.module.ts
│       │   ├── 📁 auth/
│       │   │   ├── auth.controller.ts  # HTTP 控制器
│       │   │   ├── auth.service.ts     # gRPC 客户端服务
│       │   │   └── auth.module.ts
│       │   ├── 📁 order/
│       │   │   ├── order.controller.ts
│       │   │   ├── order.service.ts
│       │   │   └── order.module.ts
│       │   ├── 📁 product/
│       │   │   ├── product.controller.ts
│       │   │   ├── product.service.ts
│       │   │   └── product.module.ts
│       │   └── 📁 common/
│       │       └── ...
│       ├── test/
│       ├── Dockerfile
│       └── package.json
├── 📁 libs/                           # 共享库
│   ├── 📁 common/                     # 通用工具库
│   │   ├── src/
│   │   │   ├── 📁 protos/             # 生成的 gRPC 类型
│   │   │   │   ├── auth/
│   │   │   │   ├── order/
│   │   │   │   └── product/
│   │   │   ├── 📁 utils/
│   │   │   │   ├── grpc-client.util.ts
│   │   │   │   ├── validation.util.ts
│   │   │   │   └── logger.util.ts
│   │   │   ├── 📁 decorators/
│   │   │   │   └── grpc-metadata.decorator.ts
│   │   │   ├── 📁 interceptors/
│   │   │   │   └── grpc-logging.interceptor.ts
│   │   │   └── 📁 filters/
│   │   │       └── grpc-exception.filter.ts
│   │   └── package.json
│   ├── 📁 database/                   # 数据库共享模块
│   │   ├── src/
│   │   │   ├── database.module.ts
│   │   │   ├── 📁 repositories/
│   │   │   │   └── base.repository.ts
│   │   │   └── 📁 entities/
│   │   │       └── base.entity.ts
│   │   └── package.json
│   └── 📁 config/                     # 配置共享模块
│       ├── src/
│       │   ├── config.module.ts
│       │   ├── config.service.ts
│       │   └── 📁 schemas/
│       │       ├── app-config.schema.ts
│       │       ├── database-config.schema.ts
│       │       └── grpc-config.schema.ts
│       └── package.json
├── 📁 k8s/                           # Kubernetes 配置
│   ├── 📁 auth-service/
│   │   ├── deployment.yaml
│   │   ├── service.yaml
│   │   ├── configmap.yaml
│   │   └── secret.yaml
│   ├── 📁 order-service/
│   │   ├── deployment.yaml
│   │   └── service.yaml
│   ├── 📁 product-service/
│   │   ├── deployment.yaml
│   │   └── service.yaml
│   ├── 📁 api-gateway/
│   │   ├── deployment.yaml
│   │   ├── service.yaml
│   │   └── ingress.yaml
│   └── 📁 istio/                      # Istio 服务网格配置（可选）
│       ├── virtual-service.yaml
│       ├── destination-rule.yaml
│       └── gateway.yaml
├── 📁 docker-compose/                # Docker 编排
│   ├── docker-compose.dev.yml
│   ├── docker-compose.prod.yml
│   ├── docker-compose.test.yml
│   └── 📁 config/
│       ├── prometheus.yml
│       └── grafana-dashboard.yml
├── 📁 scripts/                       # 构建和部署脚本
│   ├── generate-proto.sh
│   ├── build-all.sh
│   ├── deploy-k8s.sh
│   └── migrate-db.sh
├── 📁 docs/                          # 文档
│   ├── 📁 api/
│   │   ├── auth-api.md
│   │   ├── order-api.md
│   │   └── product-api.md
│   ├── 📁 architecture/
│   │   ├── system-architecture.md
│   │   └── grpc-design.md
│   └── 📁 deployment/
│       ├── local-setup.md
│       └── production-deployment.md
├── package.json                      # 工作空间根配置
├── nest-cli.json                     # NestJS CLI 配置
├── tsconfig.json                     # TypeScript 根配置
├── lerna.json                        # Lerna 配置（monorepo 管理）
├── .env.example                      # 环境变量示例
├── .gitignore
├── .dockerignore
├── docker-compose.yml               # 主编排文件
├── README.md
└── Makefile                         # 构建命令简化

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).

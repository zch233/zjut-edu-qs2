# vue2_cli5

## Project setup

```
yarn install
```

### Compiles and hot-reloads for development

```
yarn serve
```

### Compiles and minifies for production

```
yarn build
```

### Lints and fixes files

```
yarn lint
```

### Customize configuration

See [Configuration Reference](https://cli.vuejs.org/config/).
#### 测试环境
- tag规则：`test-oss-uat-v(.+)  如：test-oss-uat-v0.1.0、test-oss-uat-v0.1.1`
- 地址: https://demo.group-ds.com/bmo-questionnaire-pc-uat   https://demo.group-ds.com/bmo-questionnaire-pc-uat
- 流水线地址：https://flow.aliyun.com/pipelines/1686962/current
- oss路径: `oss://gupo-healthy-ai/operations/v0/`
- build 命令：`npm run build:stage`
- publicPath: ""
#### 生产环境
- tag规则：release-oss-v(.+)如：release-oss-v0.1.0、release-oss-v0.1.1
- 访问地址：
- 公网：https://release.group-ds.com/bmo-questionnaire-pc/  端口：80、443
- gupo内网：
- 同一集群内：
- 流水线地址：https://flow.aliyun.com/pipelines/1722056/current
- oss信息：
- bucket：oss://gupo-release
- 根目录：oss://gupo-release/bmo-questionnaire-pc/

#### 玉环卫建(5498)
- tag规则：release-local_5498-master-v(.+)如：release-local_5498-master-v0.0.1、release-local_5498-master-v0.0.2
- 访问地址：
- 公网：
- gupo内网：http://192.168.6.116:50010/bmo-questionnaire-pc/
- 同一集群内：
- 卫建内网：http://192.168.10.63:31165/bmo-questionnaire-pc/
- 流水线地址：https://flow.aliyun.com/pipelines/1725313/current
- oss信息：
- bucket：
- 根目录：

#### 萧山-生产集群(5503)
- tag规则：release-k8s-5503-xiaoshan-v(.+)   如：release-k8s-5503-xiaoshan-v0.1.0、release-k8s-5503-xiaoshan-v0.1.1
- 访问地址：
- 公网：   
- gupo内网：http://gw-in.group-ds.com:50030/bmo-questionnaire-pc-xiaoshan/   端口：80
- 萧山卫建内网：
- 集群内走网关：
- apisix-gateway.apisix/bmo-questionnaire-pc-xiaoshan/端口：80
- 同一集群内：bmo-questionnaire-pc-xiaoshan.cloudladder-apps-bmo.svc端口：80
- 流水线地址：https://flow.aliyun.com/pipelines/1821761/current

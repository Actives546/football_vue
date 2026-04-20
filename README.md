# 前端项目生成提示词（Vue3 + JavaScript + Element-Plus）
> 适配后端：SpringCloud Alibaba 数字化体育赋能平台
> 要求：只搭建基础可运行架构、代码极简、注释规范、无复杂业务、与后端网关完美对接

你是一名资深前端架构师，请**严格按照以下要求**，生成一套可直接运行的 Vue3 前端项目架构，全程使用 **JavaScript + Element-Plus**，不使用 TypeScript，不实现复杂业务逻辑，仅完成项目结构、路由、接口封装、基础页面骨架，保证与后端微服务网关调通。

## 一、固定技术栈
- 框架：Vue 3
- 开发语言：JavaScript（原生，非 TS）
- UI 组件库：Element-Plus
- 构建工具：Vite
- 路由：Vue Router 4.x
- 状态管理：Pinia
- 请求库：Axios
- 后端对接方式：通过 SpringCloud Gateway 统一接口转发

## 二、项目结构要求
- 标准工程化结构，目录清晰、无冗余文件
- 必须包含：`api`、`utils`、`router`、`store`、`views`、`layouts`、`components`、环境配置文件
- 代码简洁，仅保留核心功能，不添加多余逻辑与样式

## 三、页面模块（极简骨架）
1. 登录页面


## 四、核心功能要求
1. 完成 Axios 封装，统一配置网关基础路径
2. 完成路由配置及基础路由守卫
3. 完成用户相关接口封装（登录、获取用户信息、用户列表）
4. 页面仅做骨架展示，无复杂校验、无复杂交互
5. 所有接口通过后端网关调用，解决跨域
6. 代码风格统一、注释清晰、可直接复制运行

## 五、必须交付内容（按顺序输出为标准 Markdown）
1. 完整项目树形目录结构
2. `package.json` 完整依赖配置
3. `.env.development` 环境变量配置
4. Vite 配置文件
5. 入口文件 `main.js`
6. Axios 封装文件 `utils/request.js`
7. 路由完整配置 `router/index.js`
8. Pinia 基础状态管理配置
9. 接口文件 `api/user.js`
10. 核心页面 Vue 组件代码（登录、布局、首页、用户管理）
11. 项目安装与启动运行命令
12. 与后端 SpringCloud Gateway 对接说明与测试方式
13.统一访问localhost:9000
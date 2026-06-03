# AI Code Generator - AI 代码生成器

一个基于 AI 的智能代码生成平台，支持通过自然语言对话生成网页代码，并提供实时预览和一键部署功能。

## 项目简介

本项目是一个前后端分离的 AI 代码生成应用，用户可以通过自然语言描述需求，AI 会自动生成对应的网页代码（HTML/CSS/JavaScript），并支持实时预览和一键部署到线上。

### 主要功能

- **智能对话生成代码**：通过自然语言对话，AI 自动生成网页代码
- **流式响应**：采用 SSE（Server-Sent Events）技术，实时展示代码生成过程
- **多种代码生成类型**：支持 HTML 单文件、多文件（HTML+CSS+JS）、Vue 项目等多种生成模式
- **实时预览**：生成的代码可以即时在页面中预览效果
- **一键部署**：支持将生成的网站一键部署到线上，获取可访问的 URL
- **对话历史记录**：保存用户与 AI 的对话历史，支持上下文连续对话
- **用户管理系统**：支持用户注册、登录、权限管理
- **管理员后台**：管理员可以管理用户、应用和对话记录

## 技术栈

### 后端技术

| 技术 | 版本 | 说明 |
|------|------|------|
| Spring Boot | 3.5.10 | 核心框架 |
| Java | 21 | 开发语言 |
| MyBatis-Flex | 1.11.0 | ORM 框架 |
| LangChain4j | 1.1.0 | AI 应用开发框架 |
| OpenAI API | - | AI 模型接口 |
| Redis | - | Session 存储 + AI 对话记忆存储 |
| MySQL | - | 数据库 |
| Knife4j | 4.4.0 | API 文档工具 |
| Selenium | 4.33.0 | 网页截图功能 |
| Hutool | 5.8.38 | Java 工具库 |

### 前端技术

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue | 3.5.26 | 前端框架 |
| TypeScript | 5.9.3 | 开发语言 |
| Vite | 7.3.1 | 构建工具 |
| Ant Design Vue | 4.2.6 | UI 组件库 |
| Pinia | 3.0.4 | 状态管理 |
| Axios | 1.13.3 | HTTP 请求库 |
| Markdown-it | 14.1.1 | Markdown 渲染 |
| Highlight.js | 11.11.1 | 代码高亮 |

## 项目结构

```
cmm-ai-code/
├── cmm-ai-code-backtend/          # 后端项目
│   ├── sql/                       # 数据库脚本
│   │   └── db.sql                 # 数据库表结构
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── org/example/cmmaicodebacktend/
│   │   │   │       ├── ai/        # AI 相关模块
│   │   │   │       │   ├── factory/    # AI 服务工厂
│   │   │   │       │   ├── model/      # AI 模型定义
│   │   │   │       │   ├── tools/      # AI 工具（文件写入等）
│   │   │   │       │   └── AiCodeGeneratorService.java
│   │   │   │       ├── config/    # 配置类
│   │   │   │       ├── controller/ # 控制器
│   │   │   │       ├── core/      # 核心业务模块
│   │   │   │       │   ├── builder/    # Vue 项目构建器
│   │   │   │       │   ├── handler/    # 流式处理器
│   │   │   │       │   ├── parser/     # 代码解析器
│   │   │   │       │   ├── saver/      # 文件保存器
│   │   │   │       │   └ AiCodeGeneratorFacade.java
│   │   │   │       ├── deploy/    # 部署模块
│   │   │   │       ├── exception/ # 异常处理
│   │   │   │       ├── mapper/    # MyBatis Mapper
│   │   │   │       ├── model/     # 数据模型
│   │   │   │       ├── service/   # 服务层
│   │   │   │       └ CmmAiCodeBacktendApplication.java
│   │   │   ├── resources/
│   │   │   │   ├── mapper/        # MyBatis XML
│   │   │   │   ├── prompt/        # AI Prompt 模板
│   │   │   │   ├── application.yaml
│   │   │   │   └── application-local.yaml
│   │   │   └ test/                # 测试代码
│   ├── pom.xml
│   └── tmp/                       # 临时文件目录
│       ├── code_output/           # 生成的代码输出目录
│       ├── code_deploy/           # 部署的代码目录
│
├── cmm-ai-code-frontend/          # 前端项目
│   ├── src/
│   │   ├── api/                   # API 接口定义
│   │   ├── assets/                # 静态资源
│   │   ├── components/            # 组件
│   │   ├── config/                # 配置
│   │   ├── layouts/               # 布局组件
│   │   ├── router/                # 路由配置
│   │   ├── service/               # 服务层
│   │   ├── stores/                # Pinia 状态管理
│   │   ├── utils/                 # 工具函数
│   │   ├── views/                 # 页面视图
│   │   │   ├── admin/             # 管理员页面
│   │   │   ├── app/               # 应用相关页面
│   │   │   ├── user/              # 用户相关页面
│   │   │   └ HomePage.vue
│   │   ├── App.vue
│   │   ├── main.ts
│   │   └ access.ts
│   ├── package.json
│   ├── vite.config.ts
│   └── tsconfig.json
```

## 数据库设计

### 用户表 (user)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | bigint | 主键 |
| userAccount | varchar(256) | 账号 |
| userPassword | varchar(512) | 密码 |
| userName | varchar(256) | 用户昵称 |
| userAvatar | varchar(1024) | 用户头像 |
| userProfile | varchar(512) | 用户简介 |
| userRole | varchar(256) | 用户角色：user/admin |

### 应用表 (app)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | bigint | 主键 |
| appName | varchar(256) | 应用名称 |
| cover | varchar(512) | 应用封面 |
| initPrompt | text | 应用初始化 Prompt |
| codeGenType | varchar(64) | 代码生成类型 |
| deployKey | varchar(64) | 部署标识 |
| deployedTime | datetime | 部署时间 |
| userId | bigint | 创建用户 ID |

### 对话历史表 (chat_history)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | bigint | 主键 |
| message | text | 消息内容 |
| messageType | varchar(32) | 消息类型：user/ai |
| appId | bigint | 应用 ID |
| userId | bigint | 用户 ID |
| parentId | bigint | 父消息 ID |

## 快速开始

### 环境要求

- JDK 21+
- Node.js 20.19+ 或 22.12+
- MySQL 8.0+
- Redis 6.0+

### 后端启动

1. **克隆项目**

```bash
git clone https://github.com/AMcza/AiCodeProject.git
cd AiCodeProject
```

2. **创建数据库**

```sql
CREATE DATABASE cmm_ai_code;
```

3. **执行数据库脚本**

执行 `cmm-ai-code-backtend/sql/db.sql` 文件创建数据表。

4. **配置后端**

修改 `cmm-ai-code-backtend/src/main/resources/application-local.yaml`：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/cmm_ai_code
    username: root
    password: your_password
  data:
    redis:
      host: 127.0.0.1
      port: 6379
      password: your_redis_password
```

5. **配置 AI API**

在配置文件中添加 OpenAI API 配置（或使用其他兼容的 AI 服务）。

6. **启动后端**

```bash
cd cmm-ai-code-backtend
mvn spring-boot:run
```

后端服务将在 `http://localhost:8123/api` 启动。

### 前端启动

1. **安装依赖**

```bash
cd cmm-ai-code-frontend
npm install
```

2. **配置前端**

修改 `cmm-ai-code-frontend/src/config/env.ts`：

```typescript
export const API_BASE_URL = 'http://localhost:8123/api';
```

3. **启动开发服务器**

```bash
npm run dev
```

前端服务将在 `http://localhost:5173` 启动。

### 生产部署

#### 后端打包

```bash
cd cmm-ai-code-backtend
mvn clean package -DskipTests
```

生成的 jar 包在 `target/` 目录下。

#### 前端打包

```bash
cd cmm-ai-code-frontend
npm run build
```

生成的静态文件在 `dist/` 目录下。

## API 文档

启动后端后，访问 Knife4j API 文档：

- 地址：`http://localhost:8123/api/doc.html`

## 核心功能说明

### AI 代码生成流程

1. 用户创建应用，设置初始 Prompt
2. 用户在应用中通过对话描述需求
3. AI 使用 LangChain4j 调用 OpenAI API 生成代码
4. 代码解析器解析 AI 返回的代码内容
5. 文件保存器将代码保存到指定目录
6. 前端实时预览生成的网页
7. 用户可以一键部署，获取线上访问地址

### 流式响应机制

项目采用 SSE（Server-Sent Events）技术实现流式响应：

- 后端使用 Reactor Flux 实现流式输出
- 前端使用 EventSource 接收流式数据
- 实时展示 AI 生成过程，提升用户体验

### 对话记忆机制

- 使用 Redis 存储对话记忆
- LangChain4j 的 `@MemoryId` 实现对话隔离
- 每个应用独立维护对话上下文

## 项目截图

> 用户可以通过对话生成网页代码，右侧实时预览效果。

## 开发计划

- [ ] 支持更多代码生成类型（React、Angular 等）
- [ ] 增加代码质量检查功能
- [ ] 支持自定义 AI 模型配置
- [ ] 增加模板库功能
- [ ] 支持团队协作开发

## 贡献指南

欢迎提交 Issue 和 Pull Request 来帮助改进项目。

## 许可证

MIT License

## 联系方式

如有问题或建议，请通过 GitHub Issues 联系。
# TypeScript 和 ESLint 使用说明

## 快速开始

### 开发脚本

- `npm run dev` - 运行原始 JavaScript 文件
- `npm run dev:ts` - 使用 ts-node 运行 TypeScript 文件
- `npm run build` - 编译 TypeScript 到 JavaScript
- `npm run build:watch` - 监听模式编译
- `npm run start` - 运行编译后的 JavaScript 文件

### 代码检查

- `npm run lint` - 运行 ESLint 检查代码
- `npm run lint:fix` - 自动修复 ESLint 问题
- `npm run type-check` - 仅进行类型检查，不生成文件

## 项目结构

```
lark_bot/
├── src/                 # TypeScript 源文件目录
│   ├── index.d.ts      # 全局类型声明
│   └── *.ts            # TypeScript 源文件
├── dist/               # 编译后的 JavaScript 文件
├── .eslintrc.js        # ESLint 配置
├── tsconfig.json       # TypeScript 配置
└── index.js            # 原始 JavaScript 入口文件（可选）
```

## TypeScript 配置要点

- 启用严格模式 (`"strict": true`)
- 目标编译到 ES2022
- 输出目录为 `dist/`
- 源码目录为 `src/`
- 启用路径映射 (`@/*` 映射到 `src/*`)

## ESLint 规则要点

- 使用 TypeScript ESLint 解析器
- 启用推荐的 TypeScript 规则
- 强制函数返回类型标注（警告级别）
- 禁止使用 `any` 类型（警告级别）
- 强制使用 `const` 代替 `var`
- 单引号、2个空格缩进、尾随分号

## 环境变量

在 `src/index.d.ts` 中声明您的环境变量类型：

```typescript
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      API_KEY: string;
      PORT: string;
      // 添加更多环境变量...
    }
  }
}
```

## 迁移到 TypeScript

1. 将 `.js` 文件重命名为 `.ts`
2. 添加类型注解
3. 运行 `npm run type-check` 检查类型
4. 运行 `npm run lint:fix` 修复代码风格问题
# 新人入门指南

## 仓库概览
- 本项目是一个面向 React 与 Vue3 的 Monaco Editor 包装库，内置 Web Worker 优化、自定义语言工具以及完整的 Spark SQL 支持，基于 pnpm 的 monorepo 管理。该特性列表和核心目标可以从根目录 README 获取直观概览。【F:README.md†L3-L42】

## 目录结构速览
- 仓库采用 `packages/` 目录拆分核心逻辑与框架适配层：`core` 提供共享逻辑，`react` 与 `vue` 暴露各自的组件封装，配合 workspace 配置统一构建和发布流程。【F:README.md†L20-L28】

## 核心包（packages/core）
- `EditorManager` 负责创建、销毁以及更新 Monaco 实例，是所有框架封装复用的基础，支持默认配置、主题与语言切换等常见能力。【F:packages/core/src/editor-manager.ts†L4-L101】
- `language-provider` 暴露注册自定义语言、构建补全与高亮提供者的工具函数，帮助快速扩展新的语法支持。【F:packages/core/src/language-provider.ts†L4-L117】
- `worker-loader` 对 Web Worker 初始化进行了封装，既支持本地打包的 worker，也支持 CDN 加载策略，确保编辑器在大型文件场景下保持流畅。【F:packages/core/src/worker-loader.ts†L4-L67】
- `index.ts` 汇总导出核心 API，并将 Spark SQL 语言包作为一等公民提供给上层框架使用，保持统一入口。【F:packages/core/src/index.ts†L3-L43】

## React 适配层（packages/react）
- `MonacoEditor` 组件通过 `forwardRef` 暴露编辑器实例方法，封装生命周期内的 Worker 初始化、属性同步与事件回调，是 React 应用的主要入口。【F:packages/react/src/MonacoEditor.tsx†L1-L157】
- `index.ts` 统一再导出核心 API 与 Spark SQL 能力，开发者只需依赖 `@monaco-editor-wrapper/react` 即可获取全部功能。【F:packages/react/src/index.ts†L1-L40】

## Vue 适配层（packages/vue）
- `MonacoEditor.vue` 采用 `<script setup>`，在组合式 API 中封装 Worker 初始化、属性 watch 与方法暴露，配合 `v-model` 支持双向绑定。【F:packages/vue/src/MonacoEditor.vue†L1-L185】
- `index.ts` 与 React 版本保持一致的导出策略，确保 API 体验一致。【F:packages/vue/src/index.ts†L1-L40】

## Spark SQL 语言支持
- 项目提供覆盖 300+ 关键字、200+ 函数与完整语法高亮/补全能力的 Spark SQL 语言包，文档中包含 React 与 Vue 的快速上手示例，是理解进阶功能的核心资料。【F:docs/SPARK_SQL_USAGE.md†L1-L80】
- `examples/` 目录下提供了完整的 React/Vue 演示，可以直接运行体验语言注册、主题切换、代码格式化等高级特性。【F:examples/react-spark-sql-example.tsx†L1-L120】

## 推荐的学习路径
1. **快速体验**：按照 README 的步骤安装依赖并在任一框架中创建最小示例，熟悉组件的基本 props 与回调。【F:README.md†L30-L156】
2. **理解核心机制**：阅读 `packages/core` 中的 `EditorManager`、`language-provider` 与 `worker-loader`，掌握自定义语言注册与 Worker 配置的实现方式。【F:packages/core/src/editor-manager.ts†L4-L101】【F:packages/core/src/language-provider.ts†L4-L117】【F:packages/core/src/worker-loader.ts†L4-L67】
3. **研究语言扩展**：通过 Spark SQL 文档与示例了解完整语言包的组织方式，尝试仿照实现新的业务语言或在现有配置上迭代扩展。【F:docs/SPARK_SQL_USAGE.md†L1-L80】【F:examples/react-spark-sql-example.tsx†L1-L120】
4. **深入框架封装**：根据项目需求选择 React 或 Vue 的组件实现细节，必要时可以在对应组件中扩展更多生命周期或事件支持。【F:packages/react/src/MonacoEditor.tsx†L1-L157】【F:packages/vue/src/MonacoEditor.vue†L1-L185】

## 后续进阶建议
- **实践驱动**：结合 `examples/` 与 `docs/` 的素材，编写一个包含自定义语言、Worker 配置和主题切换的 demo，加深对 API 的理解。【F:examples/react-spark-sql-example.tsx†L1-L120】
- **关注性能优化**：了解 Worker 配置在真实部署中的差异，必要时使用 `getCDNWorkerConfig` 在生产环境走 CDN，提升加载速度。【F:packages/core/src/worker-loader.ts†L45-L67】
- **完善文档与测试**：阅读现有文档结构，在贡献新特性时同步补充 `docs/` 与示例，保持跨框架一致性，同时为核心逻辑编写单测或集成测试以保障质量。

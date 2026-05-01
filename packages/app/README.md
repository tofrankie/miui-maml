# @miui-maml/app

Web IDE，实时预览 HTML 锁屏主题并转换为 MAML。

## 开发

```bash
pnpm dev
```

浏览器打开 `http://localhost:3000`，左侧预览用户项目 HTML，右侧查看转换后的 MAML XML。

默认加载项目根目录 `examples/` 下的示例。指定项目目录：

```bash
MAML_PROJECT_DIR=/path/to/your/project pnpm dev
```

## 构建

```bash
pnpm build
```

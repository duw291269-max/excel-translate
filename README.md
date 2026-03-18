# Excel 翻译工具

基于 Next.js + Tailwind CSS 的 Excel 文档翻译工具，支持多工作表、图片 OCR 文字识别和内容翻译。

## 功能特性

- 📊 **Excel 文件上传**：支持 .xlsx, .xls 格式
- 🖼️ **图片 OCR 识别**：识别图片中的中文和英文文字
- 🌐 **内容翻译**：使用 Google Translate API 翻译文本
- 📋 **多工作表支持**：处理 Excel 中的所有工作表
- 🎨 **格式保持**：保持原 Excel 的格式和布局

## 技术栈

- **前端框架**：Next.js 15 + React 18
- **样式框架**：Tailwind CSS 3
- **文件处理**：SheetJS (xlsx)
- **OCR 引擎**：PaddleOCR (本地部署)
- **翻译服务**：Google Translate API
- **文件上传**：react-dropzone

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
excel-translate/
├── src/
│   ├── app/
│   │   ├── page.tsx              # 主页面
│   │   ├── layout.tsx            # 布局组件
│   │   └── globals.css          # 全局样式
│   └── components/
│       └── FileUpload.tsx        # 文件上传组件
├── docs/
│   └── requirements.md          # 需求文档
└── README.md
```

## 开发计划

### Phase 1 (MVP) - 已完成
- [x] 创建 Next.js 项目结构
- [x] 设置 Tailwind CSS 样式
- [x] 实现文件上传界面

### Phase 2 - 进行中
- [ ] 集成 PaddleOCR
- [ ] 实现图片文字识别
- [ ] 集成 Google Translate API

### Phase 3 - 计划中
- [ ] 实现 Excel 内容翻译
- [ ] 保持 Excel 格式输出
- [ ] 添加下载功能

## 许可证

MIT License
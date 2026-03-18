# 需求文档 - Excel 翻译工具

## 项目名称
Excel 翻译工具 (Excel Translator)

## 项目概述
一款基于 Next.js + Tailwind CSS 的 Excel 文档翻译工具，支持多工作表、图片 OCR 文字识别和内容翻译。

---

## 功能需求

### 1. 核心功能

#### 1.1 Excel 文件上传
- **支持格式**：.xlsx, .xls
- **多工作表处理**：支持读取 Excel 中的所有工作表
- **嵌套表格支持**：能够处理嵌套在 Excel 中的表格结构
- **文件大小限制**：最大 50MB

#### 1.2 图片 OCR 文字识别
- **支持图片格式**：.jpg, .png, .gif, .bmp
- **文字识别**：识别图片中的中文和英文文字
- **位置信息**：记录文字在图片中的位置坐标
- **批量处理**：支持 Excel 中的多个图片同时处理

#### 1.3 内容翻译
- **翻译引擎**：使用 Google Translate API（免费版）
- **支持语言**：
  - 中文 → 英文
  - 英文 → 中文
  - 其他语言互译（扩展功能）
- **翻译质量**：保持原文格式和语义
- **批量翻译**：支持单元格内容和 OCR 识别的文字批量翻译

#### 1.4 结果输出
- **格式保持**：保持原 Excel 的格式和布局
- **双语对照**：可选择双语对照或纯翻译模式
- **下载功能**：支持下载翻译后的 Excel 文件
- **预览功能**：在线预览翻译结果

---

## 技术需求

### 技术栈
- **前端框架**：Next.js 15 + React 18
- **样式框架**：Tailwind CSS 3
- **文件处理**：SheetJS (xlsx)
- **OCR 引擎**：PaddleOCR (本地部署)
- **翻译服务**：Google Translate API
- **状态管理**：React Context + useState
- **文件上传**：react-dropzone

### 服务器需求
- **运行环境**：Node.js 18+
- **依赖安装**：
  ```bash
  npm install next react react-dom tailwindcss
  npm install xlsx @google-cloud/translate
  npm install paddleocr python-shell
  ```

### 项目结构
```
excel-translate/
├── src/
│   ├── app/
│   │   ├── page.tsx              # 主页面
│   │   ├── layout.tsx            # 布局组件
│   │   └── globals.css          # 全局样式
│   ├── components/
│   │   ├── FileUpload.tsx        # 文件上传组件
│   │   ├── ExcelViewer.tsx       # Excel 预览组件
│   │   ├── OCRProcessor.tsx      # OCR 处理组件
│   │   └── TranslationPanel.tsx  # 翻译控制面板
│   ├── lib/
│   │   ├── excelUtils.ts        # Excel 处理工具
│   │   ├── ocrUtils.ts          # OCR 处理工具
│   │   └── translationUtils.ts  # 翻译工具
│   └── types/
│       └── index.ts             # TypeScript 类型定义
├── public/
│   └── icons/                   # 图标文件
├── docs/
│   └── requirements.md          # 需求文档
├── package.json
└── tailwind.config.ts
```

---

## MVP 功能清单

### Phase 1: 基础功能
- [x] 创建 Next.js 项目结构
- [x] 设置 Tailwind CSS 样式
- [x] 实现文件上传界面
- [x] 支持 Excel 文件解析

### Phase 2: OCR 功能
- [ ] 集成 PaddleOCR
- [ ] 实现图片文字识别
- [ ] 支持批量图片处理

### Phase 3: 翻译功能
- [ ] 集成 Google Translate API
- [ ] 实现单元格内容翻译
- [ ] 实现 OCR 文字翻译

### Phase 4: 输出功能
- [ ] 保持 Excel 格式
- [ ] 支持下载翻译结果
- [ ] 添加预览功能

---

## 用户界面设计

### 主界面布局
- **顶部导航栏**：标题、帮助文档链接
- **左侧面板**：文件上传、翻译设置
- **中间区域**：Excel 预览和编辑
- **右侧面板**：翻译进度和结果

### 交互流程
1. 用户上传 Excel 文件
2. 系统解析并显示工作表列表
3. 用户选择要翻译的工作表
4. 系统识别图片并提取文字
5. 用户确认翻译内容
6. 系统执行翻译并显示结果
7. 用户下载翻译后的文件

---

## 部署计划

### 开发环境
- 使用 `npm run dev` 启动开发服务器
- 运行在 `http://localhost:3000`

### 生产环境
- 使用 Vercel 部署（推荐）
- 或使用 Docker 容器化部署

---

## 注意事项

### 性能优化
- 大文件处理需要分块读取
- OCR 处理可能需要较长时间，需要显示进度
- 翻译 API 有调用频率限制

### 安全考虑
- 文件上传需要类型和大小验证
- 处理完成后自动清理临时文件
- 不存储用户上传的文件

### 扩展性
- 支持多种翻译引擎切换
- 支持更多图片格式
- 支持更多语言对

---

## 版本规划

### v1.0 (MVP)
- 基础 Excel 文件上传和解析
- 简单的单元格内容翻译
- 基本的图片 OCR 功能
- 翻译结果下载

### v1.1
- 改进 OCR 识别准确率
- 优化翻译质量
- 添加更多语言支持

### v2.0
- 支持批量文件处理
- 添加翻译历史记录
- 支持自定义翻译模板

---

## 最后更新
- **创建日期**：2026-03-18
- **版本**：1.0
- **状态**：MVP 开发中
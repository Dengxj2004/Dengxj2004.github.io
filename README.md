# Personal Website Documentation

## 项目概述

现代化的个人作品集网站，采用React + TypeScript + Framer Motion构建。支持深色/浅色主题切换，具备完整的导航系统、动态动画效果和响应式设计。
请访问https://dengxj2004.github.io/

## ✨ 核心功能

### 🧭 导航系统
- **固定导航栏**: 玻璃拟态效果，支持页面间无缝跳转
- **页面**: Home（主页）、Journey（历程）、Works（作品）、Life（生活）、CV（简历）
- **响应式**: 移动端汉堡菜单
- **动画**: 页面切换淡入淡出效果，激活项下划线展开动画

### 🎨 主题系统
- **深色/浅色模式**: 完整主题支持，记忆用户偏好
- **Hero自适应**: 不同主题下使用不同的渐变配色方案  
- **蓝紫配色**: 统一的蓝紫色系设计

### ✨ 视觉增强
- **动态背景**: Hero部分动画渐变背景
- **滚动进度条**: 所有详情页顶部显示阅读进度
- **3D悬浮效果**: 卡片hover时3D变换+发光阴影
- **时间轴动画**: 渐变流动中心线+呼吸脉冲圆点
- **加载状态**: 骨架屏和转圈动画

### 📄 CV页面
- **Markdown渲染**: 使用react-markdown + remark-gfm
- **专业排版**: 支持表格、代码、链接、引用等
- **打印优化**: 专门的打印样式

---

## 页面介绍

### 1. Hero (首页)
**功能**: 
- 展示个人姓名和简介
- 动画效果的文字淡入
- 滚动指示器引导用户浏览

**数据修改**: 
直接编辑 `src/sections/Hero.tsx` 文件中的以下内容：
```typescript
// 第19行: 修改姓名
Dengxj2004

// 第28行: 修改职位
Researcher & Developer

// 第37行: 修改个人简介
Exploring the frontiers of AI and Web Development.
```

---

### 2. Timeline (我的历程)
**功能**:
- 垂直时间轴展示个人经历
- 点击时间点可展开查看详细信息和图片
- 自动左右交替布局

**数据修改**:
编辑 `src/data/timelineData.ts` 文件：
```typescript
export const timelineData: TimelineEvent[] = [
  {
    id: 1,
    date: "2020",              // 修改年份
    title: "开始大学生活",      // 修改标题
    description: "开始学习计算机科学。", // 修改描述
    image: "图片URL",           // 修改图片链接
  },
  // 添加更多事件...
];
```

**字段说明**:
- `id`: 唯一标识符
- `date`: 显示的时间（可以是年份或具体日期）
- `title`: 事件标题
- `description`: 事件详细描述
- `image`: 图片URL（支持本地路径或网络链接）

---

### 3. Works Highlight (精选论文)
**功能**:
- 3D倾斜卡片展示3篇重点论文
- 鼠标移动时卡片会产生3D效果
- 点击"Explore All Works"查看全部论文

**数据修改**:
编辑 `src/data/worksData.ts` 文件：
```typescript
{
  id: 'p1',
  title: '论文标题',
  authors: '作者列表',
  year: 2024,
  journal: '期刊名称',
  abstract: '摘要',
  citation: 'APA格式引用',
  tags: ['标签1', '标签2'],
  image: '图片URL',
  isHighlight: true,  // 设置为true将显示在首页精选
}
```

---

### 4. Works Detail (论文详情)
**功能**:
- 列出所有20篇论文（APA格式）
- 按年份分组显示
- 标签分类

**数据修改**:
同样编辑 `src/data/worksData.ts`，添加或修改论文条目。不需要设置 `isHighlight` 字段的论文也会在这里显示。

---

### 5. Photography (生活掠影)
**功能**:
- 横向滚动的照片画廊
- 鼠标悬停图片会放大
- 点击"Explore More"查看完整画廊

**数据修改**:
编辑 `src/data/photoData.ts` 文件：
```typescript
{
  id: 1,
  src: '图片URL',
  title: '照片标题',
  location: '拍摄地点',
  date: '2024-01-01'
}
```

---

### 6. Photography Detail (照片详情)
**功能**:
- 网格布局展示所有照片
- 显示拍摄地点和日期
- 响应式设计，自动适配屏幕大小

**数据修改**:
同样编辑 `src/data/photoData.ts`，所有照片都会在详情页显示。

---

### 7. Papers Graph (论文知识图谱)
**功能**:
- 力导向图展示论文和关键词的关系
- 交互式节点，可拖拽和缩放
- 节点和连线颜色自适应主题

**数据修改**:
编辑 `src/data/papersData.ts` 文件：
```typescript
export const papersGraphData = {
  nodes: [
    { 
      id: 'paper1', 
      name: '论文名称', 
      val: 20,              // 节点大小
      group: 'paper'        // 'paper' 或 'keyword'
    },
    // 添加更多节点...
  ],
  links: [
    { 
      source: 'paper1',     // 起始节点ID
      target: 'keyword1'    // 目标节点ID
    },
    // 添加更多连接...
  ]
};
```

**节点类型**:
- `group: 'paper'`: 论文节点（蓝色光晕）
- `group: 'keyword'`: 关键词节点（红色光晕）

---

### 8. Contact (联系方式)
**功能**:
- 展示社交媒体和联系方式链接
- 鼠标悬停卡片上移效果

**数据修改**:
编辑 `src/sections/ContactSection.tsx` 文件：
```typescript
// 第11-13行: GitHub链接
<a href="https://github.com/你的用户名/" ...>

// 第17行: 邮箱
<a href="mailto:你的邮箱@example.com" ...>

// 第21行: LinkedIn (如果有)
<a href="你的LinkedIn链接" ...>
```

---

## 文件结构

```
src/
├── data/                    # 数据文件
│   ├── timelineData.ts     # 时间轴数据
│   ├── worksData.ts        # 论文数据
│   ├── photoData.ts        # 照片数据
│   └── papersData.ts       # 知识图谱数据
├── sections/               # 页面组件
│   ├── Hero.tsx
│   ├── TimelineSection.tsx
│   ├── WorksHighlight.tsx
│   ├── WorksDetail.tsx
│   ├── Photography.tsx
│   ├── PhotographyDetail.tsx
│   ├── PapersSection.tsx
│   └── ContactSection.tsx
└── styles/                 # 样式文件
    └── ...
```

## 快速自定义指南

### 修改个人信息
1. **姓名和简介**: 编辑 `src/sections/Hero.tsx`
2. **时间轴事件**: 编辑 `src/data/timelineData.ts`
3. **论文列表**: 编辑 `src/data/worksData.ts`
4. **照片集**: 编辑 `src/data/photoData.ts`
5. **知识图谱**: 编辑 `src/data/papersData.ts`
6. **联系方式**: 编辑 `src/sections/ContactSection.tsx`

### 图片使用建议

**方式1: 使用网络图片**
```typescript
image: 'https://example.com/your-image.jpg'
```

**方式2: 使用本地图片**
1. 将图片放到 `public/images/` 目录
2. 引用路径: `image: '/images/your-image.jpg'`

### 主题颜色自定义

编辑 `src/index.css` 文件中的CSS变量：
```css
:root {
  /* 深色主题 */
  --bg-primary: #000;
  --text-primary: #fff;
  /* ... */
}

:root[data-theme="light"] {
  /* 浅色主题 */
  --bg-primary: #f5f5f5;
  --text-primary: #1a1a1a;
  /* ... */
}
```

## 运行项目

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 技术栈

- **框架**: React + TypeScript + Vite
- **动画**: Framer Motion
- **图标**: Lucide React
- **图谱**: React Force Graph 2D
- **样式**: Vanilla CSS (CSS Variables)

## 常见问题

### Q: 如何添加更多时间轴事件？
A: 在 `src/data/timelineData.ts` 的数组中添加新对象，确保 `id` 唯一。

### Q: 如何在首页显示不同的论文？
A: 在 `src/data/worksData.ts` 中，将想要展示的论文的 `isHighlight` 设置为 `true`，最多3篇。

### Q: 如何修改主题颜色？
A: 编辑 `src/index.css` 中的 CSS 变量即可全局生效。

### Q: 照片加载很慢怎么办？
A: 建议使用压缩后的图片，或使用图床服务（如 Imgur、Cloudinary）。

---

## 📬 联系方式

- **邮箱**: xianjiangdeng06@gmail.com
- **GitHub**: [@Dengxj2004](https://github.com/Dengxj2004)
- **ORCID**: [0009-0009-8353-5548](https://orcid.org/0009-0009-8353-5548)

---

**最后更新**: 2025-12-04  
**构建工具**: React + TypeScript + Framer Motion

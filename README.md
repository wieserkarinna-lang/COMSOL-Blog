# COMSOL 仿真大冒险

> 饱和电抗器温升仿真入门课

面向第一次使用 COMSOL 的读者，以饱和电抗器为例，按步骤完成「几何 → 50 Hz 磁场 → 热源 → 传热 → 稳态温度」的流程。封面为暗色图像组合，正文采用 Mintlify 风格的明亮文档视觉：左侧目录、右侧圆角内容卡和蓝色强调。

页面作者：仿真初级召唤师
项目目录：仓库根目录（即 `my-first-site/`）

## 页面内容

- **首屏**：暗色封面、案例参数、作者封面形象、三维磁通密度结果预览
- **流程**：教程任务与四阶段阅读路线
- **6 章正文**：案例背景、几何与材料、物理场、结果、结论、COMSOL 操作附录
- **结果与公式**：磁通密度、温度截图、稳态温升公式
- **交互**：阅读进度、当前章节高亮、图片放大、移动端章节目录

页面按 TXT 的六段式结构组织，包含关键设置、设置理由、结果图像和温升公式。

## 文件结构

```text
my-first-site/
├── index.html                    页面内容
├── css/
│   ├── style.css                 页面样式与响应式布局
│   └── fonts/                    本地字体子集（无外部字体请求）
│       ├── ibm-plex-mono-400.woff2
│       ├── noto-sans-sc-400.woff2
│       └── noto-sans-sc-600.woff2
├── js/
│   └── script.js                 阅读进度、章节高亮、目录、图片查看
├── images/
│   ├── avatar.jpg                站点图标与分享图用头像
│   ├── avatar-cutout.webp        页头与封面用透明头像
│   ├── share.jpg                 社交分享封面
│   ├── hero-flux.webp            首屏裁切视图
│   ├── agent-geometry.webp       Agent 搭建的几何模型示意
│   ├── material-select-coil.webp 材料设置：选中绕组铝
│   ├── material-select-core.webp 材料设置：选中铁芯
│   ├── physics-settings.webp     磁场与固体传热模型树
│   ├── winding-flux-3d.webp      三维绕组磁通密度原图
│   ├── winding-flux-slice.webp   绕组区域磁通密度
│   ├── core-winding-flux.webp    铁芯与绕组磁通密度
│   ├── winding-temperature.webp  绕组温度场
│   └── core-temperature.webp     铁芯温度场
└── README.md
```

所有字体均已本地化，图片均为本地文件，页面不依赖外部 CDN、框架或第三方 JavaScript。

## 本地预览

在 `my-first-site/` 目录中启动一个静态服务器：

```bash
python -m http.server 8000
```

打开 `http://localhost:8000`。

直接双击 `index.html` 也可以阅读内容，但建议用本地服务器测试字体、图片放大和目录功能。

## 内容来源

- 唐嘉仪, 安定坤, 刘云鹏, 等. 特高压直流换流阀用阳极饱和电抗器流-热耦合仿真及温升特性[J/OL]. 高电压技术, 1-11[2026-12-01]. https://doi.org/10.13336/j.1003-6520.hve.20260346
- 《铁芯与绕组温升计算_1.5kA_50Hz.docx》中的参数与损耗数据
- `仿真结果图片/` 中项目提供的 COMSOL 结果截图
- `仿真结果图片/Agent搭建的几何模型示意图.png`、`材料设置选中绕组铝.png`、`材料设置选中铁芯.png`、`磁场与固体传热物理场设置.png`，页面使用 WebP 版本
- `仿真结果图片/封面形象与头像.jpg`，页面头像使用其方形裁切版本
- `材料参数.txt`：铁芯与铝绕组的热物性
- `有效B-H曲线.txt`：16 个 H-B 数据点，用于铁芯磁本构

页面按六段式呈现关键设置、结果图像及温升公式。

## 修改指南

- **文字**：编辑 `index.html` 对应的章节。
- **头像**：页头与封面使用 `images/avatar-cutout.webp`（透明抠图），站点图标使用 `images/avatar.jpg`；替换时保持相同文件名和近似比例。
- **图片**：替换 `images/` 中的同名 WebP 文件，同时保持 `width`、`height` 属性与实际比例一致。
- **颜色与字体**：在 `css/style.css` 顶部的 `:root` 中修改。
- **章节**：新增章节时，需要同时更新左侧目录、移动端目录和顶部阅读进度所依赖的 `.chapter` 结构。

## 部署

纯静态页面，可直接部署到 GitHub Pages、Vercel、Netlify 或任意静态托管服务。无需构建步骤。

### GitHub Pages

1. 在 GitHub 新建一个**公开**仓库（不要勾选初始化 README、`.gitignore` 或 License）。
2. 将本目录作为仓库根目录推送到 `main` 分支。
3. 打开仓库 **Settings → Pages**，Source 选择 **Deploy from a branch**。
4. Branch 选择 `main`，目录选择 `/ (root)`，保存。
5. 约 1 分钟后访问 `https://<用户名>.github.io/<仓库名>/`。

仓库已包含 `.nojekyll`，静态资源和中文路径无需额外构建。

# COMSOL 仿真大冒险

> 饱和电抗器温升仿真 · 粒子烟花动态仿真

面向第一次使用 COMSOL 的读者，用两个案例完成从连续场到粒子轨迹的入门：CASE 01 是饱和电抗器的电磁-热耦合与稳态温升；CASE 02 是 250 个粒子的三维烟花动态仿真。封面为暗色图像组合，正文采用 Mintlify 风格的明亮文档视觉：左侧目录、右侧圆角内容卡和蓝色强调。

页面作者：仿真初级召唤师
项目目录：仓库根目录（即 `my-first-site/`）

## 页面内容

- **CASE 01 饱和电抗器**：几何与材料、50 Hz 磁场、损耗、固体传热、稳态温度与公式。
- **CASE 02 粒子烟花**：球域与中心点、从点释放、各向同性速度分布、外壁消失、可选重力、粒子轨迹动画。
- **双案例切换**：页头导航中的 `No.1 饱和电抗器` / `No.2 放烟花` 链接，移动端放入目录弹窗；文末“下一个案例”卡片互相跳转。
- **首屏**：CASE 02 用 0–30 s 的 MP4 结果动画作为展示主视觉，配播放/暂停。
<<<<<<< HEAD
- **结果区**：三张关键帧 + 完整动画弹层。
=======
- **结果区**：三张关键帧 + 完整动画弹层；颜色仅作视觉编码的说明。
>>>>>>> 73cf4d092642bf37ed042d8035cfb5a180dddc57
- **交互**：阅读进度、当前章节高亮、图片放大、视频弹层、移动端章节目录。

页面按六段式结构组织：背景、几何与参数、物理场、结果与公式、结论、操作附录。

## 文件结构

```text
my-first-site/
├── index.html                    CASE 01 饱和电抗器温升仿真
├── case-02.html                  CASE 02 烟花粒子追踪动态仿真
├── css/
│   ├── style.css                 页面样式与响应式布局
│   └── fonts/                    本地字体子集（无外部字体请求）
│       ├── ibm-plex-mono-400.woff2
│       ├── noto-sans-sc-400.woff2
│       └── noto-sans-sc-600.woff2
├── js/
│   └── script.js                 阅读进度、章节高亮、目录、图片/视频查看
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
│   ├── core-temperature.webp     铁芯温度场
│   ├── fireworks-result.mp4      CASE 02 结果动画（0–30 s，1280×720）
│   ├── fireworks-poster.webp     首屏封面帧与壳层关键帧
│   ├── fireworks-start.webp      起始关键帧
│   └── fireworks-grow.webp       扩散关键帧
├── 参数与手册/                    TXT、B-H 数据与计算文档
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
- 自建《COMSOL 烟花粒子追踪动态仿真操作手册.pdf》：CASE 02 的模型设置、参数与检查清单
- `放烟花仿真/粒子轨迹_放烟花.mp4`：CASE 02 结果动画，1280×720、6 s 播放时长，画面时间轴为 0–30 s；首屏与完整动画弹层都使用这一版原片，参数基准仍按 0–6 s 讲解

两个案例都按六段式呈现关键设置、结果图像与公式；CASE 02 的动画截帧只用于观察形态，定量判读以 0–6 s 基准表为准。

## 修改指南

- **文字**：CASE 01 编辑 `index.html`，CASE 02 编辑 `case-02.html`。
- **案例切换**：两个页面的 `.primary-nav .nav-case` 和 `.mobile-menu__cases` 需要同步更新；新增案例时同时更新文末 `.case-next` 卡片。
- **头像**：页头与封面使用 `images/avatar-cutout.webp`（透明抠图），站点图标使用 `images/avatar.jpg`；替换时保持相同文件名和近似比例。
- **图片**：替换 `images/` 中的同名 WebP 文件，同时保持 `width`、`height` 属性与实际比例一致。
- **CASE 02 视频**：`fireworks-result.mp4` 同时用于首屏和完整动画弹层，画面时间轴 0–30 s；替换时保持 MP4（H.264）格式和 16:9 比例。
- **颜色与字体**：在 `css/style.css` 顶部的 `:root` 中修改；CASE 02 的少量青绿色在 `body.case02` 中定义。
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

# 鸟利坚共和国 · Birdem's Republic of Birdmeria

一个纯静态的单页网站：没有构建步骤，没有依赖安装，不经过任何后端。
把仓库推到 GitHub 并开启 Pages，即可访问。

**站点地址：** <https://ypacrop.github.io/Birdmeria/>

---

## 目录结构

```
.
├── index.html          # 首页（所有样式与脚本都内联在这一个文件里）
├── 404.html            # 自定义 404 页（GitHub Pages 会自动使用）
├── .nojekyll           # 关闭 Jekyll 处理，保证 assets/ 等目录被原样发布
├── .gitattributes      # 换行符与二进制文件规则
├── .gitignore
└── assets/
    ├── images/         # 背景图、图标、头像（含一个 mp4）
    └── js/
        └── quotes.js   # 首页箴言库，zh / en 两套按索引对应
```

> 入口文件必须叫 `index.html`。GitHub Pages 在目录下只会自动打开 `index.html`，
> 原标题文件名为 `homepage.html`，已改名，否则访问站点根路径会 404。

---

## 本地预览

**不要直接双击打开 `index.html`。** 用 `file://` 打开会导致部分功能失效：
`localStorage` 在部分浏览器下受限，且首页的 WebGPU 粒子特效模块在 `file://`
下会直接跳过（页面有兜底提示，但特效不出现）。

起一个本地静态服务器即可：

```bash
# Python 3（多数系统自带）
python -m http.server 8000

# 或 Node.js
npx serve .
```

然后打开 <http://localhost:8000>。

---

## 部署到 GitHub Pages

1. 把文件推到仓库的 `main` 分支：

   ```bash
   git add .
   git commit -m "部署静态站"
   git branch -M main
   git remote add origin https://github.com/YpaCrop/Birdmeria.git
   git push -u origin main
   ```

2. 打开仓库 → **Settings** → 左侧 **Pages**。
3. **Source** 选 `Deploy from a branch`，
   **Branch** 选 `main`、目录选 `/ (root)`，然后 **Save**。
4. 等约 1 分钟，首次部署完成后访问
   <https://ypacrop.github.io/Birdmeria/>。

之后每次 `git push` 到 `main`，Pages 会自动重新发布，通常一兩分钟内生效。

---

## 关于资源体积

`assets/images/` 里的三张背景图合计约 17 MB，仓库总体约 18 MB。
目前完全可以正常使用，但首次打开首页时背景图加载会偏慢，移动网络下尤其明显。
如果要优化，最有效的一步是**把这几张 PNG 转成 WebP 并把宽度限制在 2560px 左右**，
通常能把体积压到原来的十分之一以内，肉眼几乎看不出差别。转换后记得同步修改
`index.html` 里对应的 `url("assets/images/...")` 引用。

---

## 已知待办

导航菜单「链接集」里有三个入口指向尚不存在的页面，点击会落到 `404.html`：

- `history.html` —— 鸟国历史
- `library.html` —— 恒简馆
- `news.html` —— 鸟国新闻网

补齐这三个文件后放进仓库根目录即可自动生效，无需修改其他配置。

另外，`404.html` 里的「返回首页」按钮地址写死在脚本的 `SITE_ROOT` 变量里
（当前为 `/Birdmeria/`）。**如果仓库改名，或者以后绑定了自定义域名，
记得改这一行**，否则 404 页上的返回按钮会指向不存在的地址。

---

## 外部依赖

页面运行时从 CDN 加载以下资源，需要访客能访问外网：

| 资源 | 用途 | 地址 |
| --- | --- | --- |
| GSAP 3.15.0 | 首屏动画 | `cdn.prod.website-files.com` |
| Lenis 1.3.23 | 平滑滚动 | `unpkg.com` |
| vgpu | WebGPU 粒子特效 | `esm.sh` |

三者都有降级处理：加载失败时页面仍可正常浏览，只是动画和特效不出现。

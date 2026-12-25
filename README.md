```

8888888b.           888 888  .d8888b.           888    d8b              888888b.   888                   
888  "Y88b          888 888 d88P  Y88b          888    88P              888  "88b  888                   
888    888          888 888 888    888          888    8P               888  .88P  888                   
888    888 888  888 888 888 888         8888b.  888888 "  .d8888b       8888888K.  888  .d88b.   .d88b.  
888    888 888  888 888 888 888            "88b 888       88K           888  "Y88b 888 d88""88b d88P"88b 
888    888 888  888 888 888 888    888 .d888888 888       "Y8888b.      888    888 888 888  888 888  888 
888  .d88P Y88b 888 888 888 Y88b  d88P 888  888 Y88b.          X88      888   d88P 888 Y88..88P Y88b 888 
8888888P"   "Y88888 888 888  "Y8888P"  "Y888888  "Y888     88888P'      8888888P"  888  "Y88P"   "Y88888 
                                                                                                     888 
                                                                                                Y8b d88P 
                                                                                                 "Y88P"  
                                                                                                 
```


这个博客使用 Jekyll 和 GitHub Pages 发布，旧版主题来自 [Hux](https://github.com/Huxpro/huxpro.github.io)。

## 本地预览

在装有 Jekyll 3.10 和 kramdown-parser-gfm 的环境中运行 `jekyll serve`，打开 <http://127.0.0.1:4000/>。
修改 `_config.yml` 后需要重启服务。Jekyll 构建时会按页面内联 `_includes/css/` 中的样式和 `_includes/site.js`，无需运行旧版 Grunt 任务。根目录下的 `css/`、`js/` 只保留旧主题文件，不再发布。

## 维护内容

- 文章保存在 `_posts/`。首页使用 `subtitle` 作为摘要，缺省时取正文开头。已有文章的 `art` 指定插图，`issue` 指向原有 GitHub 讨论帖，新文章可以省略这两项。
- 正文图片请标明原始宽高，以便浏览器提前留出位置。首屏以外的配图可以用 `![图注](图片地址){: width="1400" height="800" loading="lazy" decoding="async"}`，将示例尺寸换成实际像素数。首屏主图省略 `loading="lazy"`。
- 首页插画保存在 `static/art/`。更换图片时，同步更新两档 AVIF 和回退用的 WebP。黑猫主图在 `index.html` 中引用，文章封面图集及各封面的位置在 `_includes/css/home.css` 中定义。
- `_config.yml` 中的 `topics` 定义首页筛选项及其显示名称。站内搜索索引、归档、标签和站点地图由 Jekyll 生成。
- 下载页位于 `/downloads/`。更新 `_data/downloads.yml` 时，将版本号、文件名、平台和安装提示与同一次正式发布核对。每个版本须有 `SHA256SUMS.txt`，否则需同步调整校验链接。页面上的“最新发布”始终指向 GitHub Releases 的最新正式版。

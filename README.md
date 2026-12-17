# my-blog

一个零构建的个人知识博客：**纯静态 + Markdown 写作 + git push 即上线**。

## 怎么写文章

1. 在 `posts/` 目录新建一个 `.md` 文件，例如 `posts/第二篇.md`
2. 在 `posts.json` 里加一条记录（标题 / 日期 / 文件名）
3. `git add . && git commit -m "新文章" && git push`
4. 等几十秒，网站就更新了

## 部署

见下方「上线三步」：
- GitHub Pages 托管（免费）
- 可选：Cloudflare 绑自定义域名（免费套餐）

## 目录结构

```
my-blog/
├── index.html      # 首页：文章列表
├── style.css       # 样式
├── app.js          # 读取列表 + 渲染 Markdown
├── posts.json      # 文章清单
└── posts/          # Markdown 文章放这里
    └── hello-world.md
```

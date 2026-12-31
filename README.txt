# 深圳市云焜科技有限公司 官网 · 部署与 GEO 说明

## 文件清单（7 个页面 + 4 个文本文件）
- `index.html` 首页：首屏、关键信息、数据条、服务摘要、热门型号
- `products.html` 产品目录：全部产品 + 品类筛选 + 详情弹窗 + 询盘预填
- `services.html` 服务与采购：六条业务线 + 项目展示
- `why-us.html` 优势：五条核心卖点（15 年 3C 制造、OEM/ODM、CE/FCC/RoHS、覆盖欧美澳、低 MOQ）+ 日常合作方式 + 数据条 + 项目展示
- `process.html` 流程：从询盘到交付六步
- `faq.html` 常见问题（带 FAQPage 结构化数据）
- `contact.html` 联系：WhatsApp / 邮箱 / 询盘表单
- 每个页面自带独立 title、description、canonical 与 hreflang，导航互链
- `style.css` 样式
- `script.js` 语言切换、移动端菜单、询盘表单
- `llms.txt` 面向 AI 助手的站点索引
- `llms-full.txt` 面向 AI 助手的完整正文
- `robots.txt` 放行主流 AI 爬虫
- `sitemap.xml` 站点地图
- `markdown/` 每个页面对应的 Markdown 版本，含 `markdown/README.md` 索引
- `.nojekyll` 跳过 GitHub 的 Jekyll 处理

## 上传 GitHub Pages
1. GitHub 新建仓库，例如 `yunkun-site`。
2. 把本文件夹里的全部文件（不是文件夹本身）上传到仓库根目录。
3. Settings → Pages → Source: Deploy from a branch → Branch: main / root → Save。
4. 等 1–3 分钟，访问 `https://用户名.github.io/yunkun-site/`。

## 生成器里要改的地址
把生成器的「网站正式地址」改成上面的真实网址（结尾带斜杠），重新生成并覆盖，
否则 canonical、sitemap、llms.txt 里的链接仍是空的或旧的。
不填地址时，链接会用相对路径（./），项目仓库子路径也能正常跳转。

## 询盘怎么到你手上（两种通道）
1. **邮件（主通道）**：在生成器「联系方式 → Web3Forms Key」填上免费 Key（web3forms.com 注册即得，注册邮箱就是收件邮箱）。访客提交后，内容直接进邮箱，同时在 Web3Forms 后台留记录（免费版 250 封/月）。
2. **WhatsApp（备用通道）**：表单下方有 `Send via WhatsApp` 按钮，访客点一下就直接打开你的 wa.me，姓名、公司、国家、邮箱和需求已自动填好，你在 WhatsApp 里立刻能收到。
3. 没填 Web3Forms Key 时，表单会调起访客自己的邮件程序（mailto），网页会明确提示“若没有反应请点 WhatsApp 按钮”，不会再假装已发送。

## 上传前必填
- [ ] 详细地址：街道门牌（Schema 与页面底部会直接用）。
- [ ] 邮箱 / WhatsApp：至少填一个，否则页面只提示“请邮件联系”。
- [ ] 首屏背景图与案例图：只放自己拍摄或已获授权的素材。
- [ ] 案例描述：客户名未经许可不出现。

## 绑定自有域名（可选）
1. 仓库根目录新建 CNAME 文件，内容只写一行域名，例如 `yunkun.com`。
2. 域名 DNS 加 CNAME 指向 `用户名.github.io`。
3. Pages 设置里勾选 Enforce HTTPS。
4. 把生成器的站点地址改成 `https://yunkun.com/`，重新生成覆盖。

## GEO（生成式引擎优化）自查
- [ ] 填好真实地址、邮箱、WhatsApp：Schema 与 llms.txt 会带这些实体信息。
- [ ] 填统一社会信用代码与成立年份：AI 判断公司实体时更易对齐。
- [ ] 案例只写可公开内容，客户名未经许可不出现。
- [ ] 上传后到 Google Search Console / Bing Webmaster 提交 sitemap.xml。
- [ ] 用 Rich Results Test 检查 FAQPage 与 Organization 是否通过。
- [ ] 起一个真实客户的提问（例如“who does mold structure design in Shenzhen”）看 AI 摘要是否会引用本页 Key facts。

## 注意
- GitHub Pages 在大陆访问不稳定，面向海外客户更合适。
- 绑定自有域名后再改一次 siteUrl，重新生成。


## Pages
- https://www.szyunkun.com/ — Phone, Tablet  Accessories Sourced from Shenzhen
- https://www.szyunkun.com/products.html — Product Catalog
- https://www.szyunkun.com/services.html — Services & Sourcing
- https://www.szyunkun.com/why-us.html — Why YUNKUN
- https://www.szyunkun.com/process.html — How We Work
- https://www.szyunkun.com/faq.html — Frequently Asked Questions
- https://www.szyunkun.com/contact.html — Contact YUNKUN

## Markdown
The ZIP now includes a `markdown/` folder with one `.md` file for every page, `markdown/README.md` as the index and `markdown/llms.txt` as a copy of the AI index. Each HTML page also links to its Markdown version in the footer and metadata.

Edit any page in generator.html, then re-export the ZIP and replace all files on GitHub.

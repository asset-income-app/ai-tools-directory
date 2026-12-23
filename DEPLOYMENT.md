# 🚀 Vercel 部署指南

## 方法一：通过 GitHub 自动部署（推荐）

### 步骤 1：推送代码到 GitHub

```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: AI Tools Directory with 200+ tools"

# 添加远程仓库（替换为你的 GitHub 仓库地址）
git remote add origin https://github.com/你的用户名/ai-tools-directory.git

# 推送到 GitHub
git push -u origin main
```

### 步骤 2：连接 Vercel

1. 访问 https://vercel.com
2. 点击 "Sign Up" 使用 GitHub 账号注册
3. 点击 "Add New..." → "Project"
4. 选择你的 GitHub 仓库 "ai-tools-directory"
5. 点击 "Import"

### 步骤 3：配置项目

Vercel 会自动检测到 Next.js 项目，无需额外配置。

- **Framework Preset**: Next.js（自动检测）
- **Root Directory**: `./`
- **Build Command**: `npm run build`（自动填充）
- **Output Directory**: `out`（自动填充）

点击 "Deploy" 按钮，等待 2-3 分钟即可完成部署。

### 步骤 4：获取域名

部署完成后，Vercel 会分配一个免费域名：
- 格式：`your-project.vercel.app`
- 示例：`ai-tools-directory.vercel.app`

你也可以添加自定义域名：
1. 进入项目设置 → Domains
2. 输入你的域名（如 `aitoolsdirectory.com`）
3. 按提示配置 DNS 记录

---

## 方法二：通过 Vercel CLI 部署

### 安装 Vercel CLI

```bash
npm install -g vercel
```

### 登录 Vercel

```bash
vercel login
```

### 部署项目

```bash
# 在项目根目录执行
vercel

# 首次部署会询问：
# ? Set up and deploy "~/ai-tools-directory"? [Y/n] y
# ? Which scope do you want to deploy to? 选择你的用户名
# ? Link to existing project? [y/N] n
# ? What's your project's name? ai-tools-directory
# ? In which directory is your code located? ./
# ? Want to modify these settings? [y/N] n
```

等待 2-3 分钟，部署完成后会显示访问链接。

### 生产环境部署

```bash
vercel --prod
```

---

## 🔧 环境变量配置

在 Vercel 项目设置中添加环境变量：

1. 进入项目 → Settings → Environment Variables
2. 添加以下变量：

| 变量名 | 值 | 环境 |
|--------|-----|------|
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` | Production, Preview, Development |
| `NEXT_PUBLIC_ADSENSE_ID` | `ca-pub-XXXXXXXXXXXXXXXX` | Production |

### 获取 AdSense Publisher ID

1. 访问 https://www.google.com/adsense
2. 注册/登录账号
3. 在 "账户" → "账户信息" 中找到 Publisher ID
4. 格式：`ca-pub-1234567890123456`

---

## 📊 部署后配置

### 1. Google Search Console

1. 访问 https://search.google.com/search-console
2. 添加你的网站域名
3. 验证方式：选择 "HTML 文件" 或 "Google Analytics"
4. 提交站点地图：`https://your-domain.com/sitemap.xml`

### 2. Google Analytics

在 `app/layout.tsx` 中添加：

```tsx
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"
/>
<Script id="google-analytics" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

### 3. 自定义域名（可选）

1. 在 Vercel 项目设置中添加域名
2. 配置 DNS 记录：
   - A 记录：`76.76.76.76`
   - CNAME 记录：`cname.vercel-dns.com`

---

## 🔄 自动部署

### GitHub 集成（已配置）

每次推送到 `main` 分支，Vercel 会自动重新部署：

```bash
git add .
git commit -m "Update tools"
git push
```

### 预览部署

创建 Pull Request 时，Vercel 会自动创建预览链接：
- 格式：`https://ai-tools-directory-xyz123.vercel.app`

---

## 💰 变现设置

### Google AdSense 审核流程

1. 确保网站有足够内容（200+ 工具已满足）
2. 提交审核申请
3. 等待 1-7 天审核
4. 审核通过后替换 Publisher ID

### 广告位置优化

当前已集成的广告位：
- ✅ Header Banner（页眉）
- ✅ Footer Banner（页脚）
- ✅ In-Content Ads（内容中）
- ✅ Sidebar Ads（侧边栏）
- ✅ Responsive Auto Ads（自动广告）

---

## 🎯 性能优化建议

### 1. 图片优化

当前使用 Next.js Image 组件，已自动优化：
- 懒加载
- 响应式图片
- WebP 格式支持

### 2. 缓存策略

在 `vercel.json` 中已配置：
- 静态资源缓存 1 年
- HTML 文件不缓存（自动更新）

### 3. CDN 分配

Vercel 自动使用全球 CDN：
- 美国东部（iad1）为主节点
- 全球 100+ 边缘节点

---

## 📈 监控与分析

### Vercel Analytics

在项目设置中启用：
1. Settings → Analytics
2. 开启 "Web Analytics"
3. 查看实时访客数据

### 日志查看

```bash
vercel logs [deployment-url]
```

---

## 🔒 安全设置

已配置的安全头（在 `vercel.json` 中）：
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`

---

## 🆘 常见问题

### Q: 部署失败怎么办？

检查构建日志：
```bash
vercel logs --follow
```

常见错误：
- Node.js 版本不匹配：在 `package.json` 中添加：
  ```json
  "engines": {
    "node": "18.x"
  }
  ```

### Q: 如何回滚到上一个版本？

```bash
vercel rollback
```

### Q: 如何查看部署状态？

```bash
vercel list
```

### Q: 如何删除项目？

```bash
vercel remove [project-name]
```

---

## 📝 更新维护

### 添加新工具

编辑 `data/tools.json`，添加新对象：

```json
{
  "id": "new-tool",
  "name": "New AI Tool",
  "description": "...",
  ...
}
```

提交并推送：
```bash
git add data/tools.json
git commit -m "Add new tool: New AI Tool"
git push
```

Vercel 会自动重新部署。

---

## ✅ 部署检查清单

- [ ] 代码已推送到 GitHub
- [ ] Vercel 项目已创建
- [ ] 环境变量已配置
- [ ] 域名已设置（可选）
- [ ] Google Search Console 已提交
- [ ] Google Analytics 已集成（可选）
- [ ] AdSense 已申请（流量稳定后）
- [ ] 网站可正常访问

---

**部署完成后，你的网站将：**
- 🌍 全球 CDN 加速
- 📱 响应式设计，支持所有设备
- 🔍 SEO 优化，利于搜索引擎收录
- 💰 AdSense 集成，准备变现
- ⚡ 静态生成，超快加载速度
- 🔄 自动部署，推送即更新

**预计流量与收益：**
- 月流量：10K-50K 访问（初期）
- CPC：$1-5（美国市场）
- 预计月收益：$50-500（流量稳定后）
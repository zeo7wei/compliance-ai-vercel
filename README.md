# 🚀 Vercel 部署指南 - 美妆广告合规 AI 助理

## 📦 完整部署步骤

### 第一步：上传到 GitHub

#### 方法A：创建新仓库（推荐）

1. **访问 GitHub**：https://github.com
2. **创建新仓库**：
   - 仓库名：`compliance-ai-vercel`
   - 设置为 Public 或 Private
   - ✅ 勾选 "Add a README file"
3. **上传文件**：
   - 点击 "Upload files"
   - 拖入解压后的所有文件：
     ```
     index.html
     vercel.json
     api/
       └─ qwen-ocr.js
     ```
   - 提交更改

#### 方法B：更新现有仓库

如果想用现有的 `-AI-v1` 仓库：

1. 删除 `netlify/` 文件夹和 `netlify.toml`
2. 上传新的 `vercel.json` 
3. 创建 `api/qwen-ocr.js` 文件
4. 更新 `index.html`

---

### 第二步：部署到 Vercel

#### 2.1 登录 Vercel

1. 访问：https://vercel.com
2. 点击 **"Sign Up"** 或 **"Login"**
3. 选择 **"Continue with GitHub"**
4. 授权 Vercel 访问你的 GitHub

#### 2.2 导入项目

1. 进入 Vercel 控制台
2. 点击 **"Add New..."** → **"Project"**
3. 在仓库列表找到你的仓库（如 `compliance-ai-vercel`）
4. 点击 **"Import"**

#### 2.3 配置项目

Vercel 会自动检测配置，直接：

- **Framework Preset**: Other
- **Root Directory**: `./`
- **Build Command**: 留空
- **Output Directory**: `./`

直接点击 **"Deploy"**！

#### 2.4 等待部署

- 部署时间：30秒-1分钟
- 状态变为 **"Ready"** 就成功了！

---

### 第三步：配置环境变量（重要）

#### 3.1 添加 API 密钥

1. 在 Vercel 项目页面
2. 点击 **"Settings"**
3. 左侧菜单选择 **"Environment Variables"**
4. 添加变量：
   - **Key**: `QWEN_API_KEY`
   - **Value**: `sk-d89e8cfb1eea4dfd90ddc3f5a8899910`
   - **Environment**: 勾选 Production, Preview, Development
5. 点击 **"Save"**

#### 3.2 重新部署

添加环境变量后需要重新部署：
1. 点击顶部的 **"Deployments"**
2. 点击最新部署右侧的 **"..."** 菜单
3. 选择 **"Redeploy"**
4. 确认

---

### 第四步：测试使用

#### 4.1 获取网址

部署成功后，Vercel 会给你一个网址：
```
https://你的项目名.vercel.app
```

#### 4.2 测试 OCR 功能

1. 访问你的网站
2. 上传图片
3. 选中图片
4. 点击 **"提取文字"**
5. 成功！🎉

---

## 📂 正确的文件结构

```
compliance-ai-vercel/
├── index.html          # 前端页面
├── vercel.json         # Vercel配置
└── api/
    └── qwen-ocr.js     # OCR API函数
```

---

## ✨ Vercel vs Netlify 对比

| 功能 | Vercel | Netlify |
|------|--------|---------|
| 免费流量 | 100GB/月 | 100GB/月 |
| 函数调用 | 100万次/月 | 12.5万次/月 |
| 构建时长 | 6000分钟/月 | 300分钟/月 |
| 自动部署 | ✅ | ✅ |
| 自定义域名 | ✅ | ✅ |

**Vercel 配额更大！**

---

## 🔧 常见问题

### Q1: API 返回 500 错误？
**A:** 检查环境变量是否配置正确：
- 进入 Settings → Environment Variables
- 确认 `QWEN_API_KEY` 已添加
- 重新部署

### Q2: 如何更新代码？
**A:** 
1. 在 GitHub 编辑文件
2. 提交更改
3. Vercel 自动重新部署

### Q3: 如何查看日志？
**A:** 
1. 进入项目页面
2. 点击 Deployments
3. 选择一个部署
4. 点击 "Functions" 标签查看日志

### Q4: 费用多少？
**A:** 
- **Vercel**: 完全免费（个人项目）
- **千问API**: 按量付费（几分钱/次）

---

## 🎯 检查清单

部署完成后确认：

- [ ] GitHub 仓库已创建并包含所有文件
- [ ] Vercel 成功部署（状态：Ready）
- [ ] 环境变量 `QWEN_API_KEY` 已配置
- [ ] 访问网站正常显示
- [ ] OCR 功能测试成功

全部完成就可以正常使用了！

---

## 💡 小技巧

### 自定义域名（可选）

1. 在 Vercel 项目设置中
2. 点击 **"Domains"**
3. 添加你的域名
4. 按提示配置 DNS

### 查看实时日志

1. 安装 Vercel CLI：`npm i -g vercel`
2. 运行：`vercel logs 你的项目名 --follow`

---

需要帮助？随时问我！🚀

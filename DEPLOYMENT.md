# 🚀 部署指南

## 方案一：Vercel（推薦，完全免費）

### 優點
- ✅ 完全免費
- ✅ 自動 HTTPS
- ✅ 全球 CDN 加速
- ✅ 自動部署（推送程式碼即更新）
- ✅ 提供免費網域

### 步驟

1. **註冊 Vercel 帳號**
   - 前往 [vercel.com](https://vercel.com)
   - 用 GitHub 帳號登入

2. **推送程式碼到 GitHub**
   ```bash
   cd erp-questionnaire-chat
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

3. **在 Vercel 匯入專案**
   - 點擊「New Project」
   - 選擇你的 GitHub repo
   - 點擊「Deploy」
   - 等待 2-3 分鐘，完成！

4. **獲得網址**
   - 會得到類似 `your-project.vercel.app` 的網址
   - 可以綁定自己的網域（免費）

---

## 方案二：Netlify（也很簡單）

### 優點
- ✅ 免費
- ✅ 操作簡單
- ✅ 自動 HTTPS

### 步驟

1. 前往 [netlify.com](https://netlify.com)
2. 拖曳整個 `erp-questionnaire-chat` 資料夾到網頁
3. 等待部署完成
4. 獲得網址

---

## 方案三：匯出靜態檔案（最簡單）

如果你只想要一個 HTML 檔案，可以：

### 步驟

1. **修改 next.config.js**
   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: 'export',
   };

   module.exports = nextConfig;
   ```

2. **建立靜態檔案**
   ```bash
   npm run build
   ```

3. **檔案位置**
   - 所有檔案會在 `out/` 資料夾
   - 可以直接放到任何網頁伺服器

4. **本地測試**
   ```bash
   npx serve out
   ```

---

## 方案四：自己的伺服器

### 需求
- Node.js 18+
- PM2（保持服務運行）

### 步驟

1. **上傳程式碼到伺服器**
   ```bash
   scp -r erp-questionnaire-chat user@your-server:/var/www/
   ```

2. **安裝依賴**
   ```bash
   cd /var/www/erp-questionnaire-chat
   npm install
   npm run build
   ```

3. **使用 PM2 運行**
   ```bash
   npm install -g pm2
   pm2 start npm --name "erp-questionnaire" -- start
   pm2 save
   pm2 startup
   ```

4. **設定 Nginx 反向代理**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

---

## 🎯 推薦方案

### 給不懂技術的人
→ **方案一（Vercel）** - 最簡單，跟著步驟做就好

### 給想要快速測試的人
→ **方案二（Netlify）** - 拖曳上傳，30 秒完成

### 給想要完全控制的人
→ **方案四（自己的伺服器）** - 完全掌控

---

## 📱 分享給客戶

部署完成後，你可以：

1. **直接分享網址**
   ```
   https://your-project.vercel.app
   ```

2. **製作 QR Code**
   - 用 [qr-code-generator.com](https://www.qr-code-generator.com/)
   - 客戶掃碼即可填寫

3. **嵌入到官網**
   ```html
   <iframe src="https://your-project.vercel.app" 
           width="100%" 
           height="800px" 
           frameborder="0">
   </iframe>
   ```

---

## 🔧 自訂網域

### Vercel 綁定網域（免費）

1. 在 Vercel 專案設定中點擊「Domains」
2. 輸入你的網域（例如：erp.yourcompany.com）
3. 按照指示設定 DNS（通常是加一個 CNAME 記錄）
4. 等待 DNS 生效（5-30 分鐘）
5. 自動獲得 HTTPS 憑證

---

## 💡 小技巧

### 追蹤使用情況
可以加入 Google Analytics：

1. 在 `app/layout.tsx` 加入：
   ```typescript
   <Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" />
   <Script id="google-analytics">
     {`
       window.dataLayer = window.dataLayer || [];
       function gtag(){dataLayer.push(arguments);}
       gtag('js', new Date());
       gtag('config', 'GA_MEASUREMENT_ID');
     `}
   </Script>
   ```

### 加入客服聊天
可以整合 Intercom、Crisp 等客服工具

---

## ❓ 常見問題

**Q: 部署要錢嗎？**
A: Vercel 和 Netlify 都有免費方案，足夠使用

**Q: 可以用自己的網域嗎？**
A: 可以，而且免費

**Q: 資料會存在哪裡？**
A: 目前是純前端，資料只在客戶瀏覽器，不會上傳

**Q: 可以看到客戶填了什麼嗎？**
A: 目前不行，如果需要可以加後端（需要額外開發）

**Q: 手機可以用嗎？**
A: 可以！已經完全支援手機和平板

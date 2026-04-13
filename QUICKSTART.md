# 🚀 快速開始指南

## 第一次使用？跟著做就對了！

### 步驟 1：確認環境
打開終端機（Terminal），確認已安裝 Node.js：
```bash
node --version
```
應該顯示 v18 或更高版本。如果沒有，請先安裝 [Node.js](https://nodejs.org/)

---

### 步驟 2：啟動專案
```bash
# 進入專案資料夾
cd erp-questionnaire-chat

# 安裝依賴（第一次需要，之後不用）
npm install

# 啟動開發伺服器
npm run dev
```

---

### 步驟 3：開啟瀏覽器
打開瀏覽器，訪問：
```
http://localhost:3000
```

---

### 步驟 4：開始測試
1. 點擊「開始對話」
2. 像聊天一樣回答問題
3. 完成後查看報告
4. 點擊「複製報告」

---

## 🎯 現在可以做什麼？

### 1. 修改問題
編輯 `lib/questions.ts`，找到問題陣列：
```typescript
export const questions: Question[] = [
  {
    id: 'q1',
    text: '您的問題？',  // ← 改這裡
    type: 'single',
    options: ['選項1', '選項2'],  // ← 改這裡
    // ...
  },
];
```

### 2. 修改顏色
編輯 `app/globals.css` 或組件內的 Tailwind classes：
```typescript
// 例如：把紫色改成藍色
className="bg-gradient-to-r from-blue-600 to-cyan-600"
```

### 3. 部署到網路
最簡單的方式：
1. 註冊 [Vercel](https://vercel.com)（免費）
2. 連接 GitHub
3. 點擊「Deploy」
4. 獲得網址，分享給客戶！

詳細步驟請看 [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## ❓ 常見問題

**Q: 修改後沒有變化？**
A: 重新整理瀏覽器（Cmd+R 或 Ctrl+R）

**Q: 出現錯誤訊息？**
A: 
1. 確認 Node.js 版本 >= 18
2. 刪除 `node_modules` 和 `package-lock.json`
3. 重新執行 `npm install`

**Q: 如何停止伺服器？**
A: 在終端機按 `Ctrl+C`

**Q: 可以在手機上測試嗎？**
A: 可以！用手機瀏覽器訪問 `http://你的電腦IP:3000`

---

## 📚 更多資源

- [README.md](./README.md) - 完整說明文件
- [FEATURES.md](./FEATURES.md) - 功能特色詳解
- [DEPLOYMENT.md](./DEPLOYMENT.md) - 部署指南
- [COMPARISON.md](./COMPARISON.md) - 新舊版本對比

---

## 💬 需要幫助？

如果遇到問題：
1. 檢查終端機的錯誤訊息
2. 確認 Node.js 版本
3. 重新安裝依賴

---

## 🎉 完成！

現在你已經成功啟動了對話式 ERP 問卷系統！

接下來可以：
- ✅ 測試完整流程
- ✅ 修改問題內容
- ✅ 調整樣式配色
- ✅ 部署到網路
- ✅ 分享給客戶

**祝你使用愉快！** 🚀

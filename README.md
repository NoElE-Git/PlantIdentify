# Plant Identifier（Open Source Mobile App）

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

開源行動端植物辨識與實驗驗證 App，採用 **Capacitor（Android / iOS 原生相機權限）** 與 **HTTPS 行動端 PWA** 架構，結合 **Pl@ntNet（Top 5）** 與 **Google Gemini Vision（Flash / Pro 獨立形態學驗證）** 雙引擎，專為手機實地拍照實驗設計。

---

## 核心特色

- **原生行動 App 權限（Capacitor Camera）**：整合 `@capacitor/camera` 與 Android 原生權限（`CAMERA`、`INTERNET`、`READ_MEDIA_IMAGES`），免受一般 HTTP 瀏覽器阻擋。
- **極簡純 App 介面**：全螢幕行動端排版，隱藏所有多餘備註與說明文字，專注拍照、器官選擇、辨識結果、人工校正與紀錄匯出。
- **高精度多圖雙引擎辨識**：
  - 支援單次拍攝／上傳 **1～3 張不同部位照片**（例如葉片＋花朵＋全株），大幅提升實測準確率。
  - 上傳圖片自動維持高畫質 `1440px`（品質 `0.92`），保留葉脈與花部細節。
  - Pl@ntNet 檢索 Top 5 候選並由 Gemini 進行獨立形態學驗證、去錨定重排與台灣繁體中文（TaiCOL）在地化轉譯。
  - 支援於設定頁切換 **標準快速 Flash** 或 **高精準 Pro（`gemini-2.5-pro`）**；填入 API Key 儲存後自動關閉 Demo 模式。
- **開源公開使用（MIT License）**：支援一鍵透過 GitHub Pages、Vercel、Netlify 公開部署（HTTPS 自動開通手機鏡頭權限），並內建 GitHub Actions 自動編譯可安裝之 **Android APK**。

---

## 一、取得免費 API Key

1. **Pl@ntNet API Key**：前往 [https://my.plantnet.org/](https://my.plantnet.org/) 註冊取得金鑰；若透過網頁部署，請於 Pl@ntNet 後台將您的公開網址加入 Authorized origins。
2. **Google Gemini API Key**：前往 [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey) 建立金鑰。
3. 在 App 內的 **「API 設定」** 填入並點擊 **「儲存 API 金鑰」**（儲存後會自動切換為 `LIVE` 正式模式）。

---

## 二、安裝至手機（原生 Android APK / 公開 HTTPS）

### 方式 A：自動產出 Android APK（不需安裝 Android Studio）
1. 將本專案上傳至公開的 GitHub 儲存庫。
2. 進入 GitHub 儲存庫的 **Actions → Build Android APK (Capacitor)** 頁面。
3. 執行完成後即可直接下載 **Artifact：`PlantIdentifier-Android-APK`**（`app-debug.apk`），傳至 Android 手機安裝即可直接呼叫原生徒手相機！

### 方式 B：公開 HTTPS 部署（讓所有手機皆可開啟相機）
> 手機瀏覽器出於安全規範，**僅允許 `https://` 網址開啟後置鏡頭**（一般 `http://192.168.x.x` 會被手機封鎖鏡頭）。

- **GitHub Pages**：推送至 GitHub 後，於 `Settings → Pages → Source` 選擇 **GitHub Actions**，即自動發布公開 `https://` 網址。
- **Vercel / Netlify**：直接匯入 GitHub 儲存庫部署（已內建 `vercel.json` 與 `netlify.toml`，自動加上 `Permissions-Policy: camera=(self)` 標頭）。

### 方式 C：本機同 Wi-Fi 手機 HTTPS 實驗測試
```bash
npm install
npm run dev:mobile
```
於手機開啟終端機顯示的 `https://<本機IP>:5173`（首次需於手機點擊「繼續前往」信任自簽憑證；若無法連線，請確認 Windows 防火牆允許 TCP 5173 埠）。

---

## 三、本機開發與同步 Android 專案

```bash
npm install
npm run lint
npm run build
npm run cap:sync
```

## 授權條款

本專案採用 [MIT License](./LICENSE) 開源釋出，歡迎所有人自由使用、修改與部署。

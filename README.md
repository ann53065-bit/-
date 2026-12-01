# 煎和鍋貼 JIANHE 官網

線上網站：<https://ann53065-bit.github.io/-/>

| 檔案 | 用途 |
|---|---|
| `index.html` | 首頁（菜單、購物車、結帳、門市、3D 街景動畫） |
| `order.html` | 訂單查詢頁（品項、金額、狀態、更新時間、重新查詢） |
| `config.js` | 共用設定：訂單 API 網址 `ORDER_API_URL` |
| `sw.js` | PWA 離線快取（**改了網站檔案後，把 `VERSION` 加一**） |
| `manifest.webmanifest`、`icons/` | PWA 安裝設定與 App 圖示 |
| `images/` | 網站圖片（主視覺海報） |
| `gas/` | Google Apps Script 後端（訂單寫入 Google 試算表），說明見 `gas/README.md` |

---

## 在 VS Code 上使用

### 1. 匯入 VS Code（只要做一次，兩種方法選一種）

**方法 A：下載 ZIP（最簡單，只想在電腦上看、改看看）**

1. 安裝 [VS Code](https://code.visualstudio.com/)。
2. 打開 <https://github.com/ann53065-bit/-> → 綠色 **Code** 按鈕 → **Download ZIP**。
3. 把下載的 ZIP **解壓縮**（Windows：對檔案按右鍵 →「全部解壓縮」；Mac：點兩下）。
4. 打開 VS Code → 上方選單 **檔案 → 開啟資料夾**（File → Open Folder）→ 選剛解壓縮的資料夾
   （裡面要直接看得到 `index.html`）。
5. 如果問「**是否信任此資料夾的作者？**」→ 按 **是，我信任作者**。
6. 右下角會跳出「**是否要安裝建議的擴充功能？**」→ 按 **安裝**（會安裝 **Live Server**）。

> ZIP 方式改完的檔案**不會**自動回到 GitHub 網站上。要讓修改上線，請用方法 B。

**方法 B：用 Git 下載（要把修改上傳到網站時用這個）**

1. 安裝 [VS Code](https://code.visualstudio.com/) 與 [Git](https://git-scm.com/downloads)。
2. 打開 VS Code → 按 `Ctrl + Shift + P`（Mac：`⌘ + Shift + P`）→ 輸入 **Git: Clone** → 貼上：
   ```
   https://github.com/ann53065-bit/-.git
   ```
   選一個資料夾存放 → 按「開啟」。第一次會要求登入 GitHub，依畫面登入即可。
3. 右下角會跳出「**是否要安裝建議的擴充功能？**」→ 按 **安裝**（會安裝 **Live Server**）。

### 2. 在本機預覽網站

- 在左側檔案列表對 `index.html` 按右鍵 → **Open with Live Server**
  （或按 VS Code 最下方狀態列的 **Go Live**）。
- 瀏覽器會自動打開 `http://127.0.0.1:5500/`，**每次存檔都會自動重新整理**。
- 訂單查詢頁：`http://127.0.0.1:5500/order.html`

> ⚠️ 請用 Live Server 開，不要直接雙擊 `index.html`。
> 直接開檔案（網址是 `file:///…`）時，PWA、離線快取等功能無法運作。

> 💡 本機預覽一樣會把訂單送到正式的 Google 試算表。測試時請在姓名寫「測試」，之後到試算表刪除即可。

### 3. 修改後上傳到網站（方法 B）

1. 點左側的 **原始檔控制**（分叉圖示，或 `Ctrl + Shift + G`）。
2. 在訊息框輸入這次改了什麼（例如：`調整菜單價格`）→ 按 **✓ 提交（Commit）**。
3. 按 **同步變更（Sync Changes）** 上傳到 GitHub。
4. 約 1 分鐘後，GitHub Pages 會自動更新線上網站。

> 改了網站檔案後，記得把 `sw.js` 裡的 `VERSION` 加一（例如 `'v5'` 改成 `'v6'`），
> 已安裝成 App 的使用者才會拿到新版。

### 4.（進階・選用）在 VS Code 直接更新 Google Apps Script

不想每次複製貼上 `gas/Code.gs`，可以用 Google 官方工具 **clasp**：

1. 安裝 [Node.js](https://nodejs.org/)（選 LTS 版）。
2. 開啟 <https://script.google.com/home/usersettings> → 把 **Google Apps Script API** 打開。
3. 在 VS Code 開終端機（`` Ctrl + ` ``），依序執行：
   ```bash
   npm install -g @google/clasp
   clasp login
   ```
4. 到 Apps Script 編輯器左側 ⚙ **專案設定** → 複製「**指令碼 ID**」，
   在專案根目錄建立檔案 `.clasp.json`：
   ```json
   { "scriptId": "貼上指令碼 ID", "rootDir": "gas" }
   ```
5. 之後每次改完 `gas/Code.gs`：
   ```bash
   clasp push
   clasp deploy -i AKfycbwhAHntxCJk8Cofc4NxFvICE8A2LV7BlhOB3qtdYUGPUmt79b8QcJoGi-cC2pGQp8PJFQ -d "更新說明"
   ```
   第一行上傳程式碼，第二行更新「網頁應用程式」到新版本（**網址不變**）。

---

## 常見修改

| 想改什麼 | 改哪裡 |
|---|---|
| 菜單品項、價格 | `index.html` 的 `PRODUCTS`，**以及** `gas/Code.gs` 的 `PRODUCTS`（價格以後者為準，改完要部署新版本） |
| 門市資訊 | `index.html` 的 `STORES`，以及 `gas/Code.gs` 的 `STORES` |
| 運費、免運門檻 | `index.html` 的 `SHIPPING_FEE`、`FREE_SHIPPING`，以及 `gas/Code.gs` 的 `CONFIG` |
| 訂單 API 網址 | `config.js` 的 `ORDER_API_URL` |
| 訂單狀態說明文字 | `order.html` 的 `STEPS` |

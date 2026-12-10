# 補助款

記錄各團隊補助款申請的 App：總覽、名單、分析表、設定四個分頁，可以離線使用、加到手機主畫面。

- 網址：https://loveyanglitw-coder.github.io/kexue/buzhukuan/
- 登入：Email 與密碼
- 資料：Firestore `buzhukuan/{uid}/items`（申請）、`buzhukuan/{uid}/photos`（照片）、`buzhukuan/{uid}/settings/main`（預算、提案單位、分類）
- 和科學符號放在同一個 repo、同一個 Firebase 專案（kexue-c58b4），資料分開存在 `buzhukuan/` 底下；登入狀態與離線快取也和科學符號分開

## Firestore 規則

規則寫在 repo 根目錄的 `firestore.rules`（含科學符號與補助款兩段）。修改後到 Firebase 主控台 → kexue-c58b4 → Firestore Database → 規則，貼上整份內容並按「發布」。

## 離線

- 網頁檔由 `sw.js` 存在手機或電腦裡，沒網路也能打開。
- 資料用 Firestore 的離線快取：沒網路時可以照常看、新增、修改，連上網路後自動同步。
- 照片存在 Firestore（每張壓縮到 1MB 以內），打開某個團隊時才下載，下載過的存在裝置裡，離線也看得到；沒看過的照片要有網路才會出現。
- 第一次登入需要網路。

## 修改後更新

改好 `buzhukuan/index.html` 後推上 `main`，GitHub Actions 會自動發布。若有改 `sw.js` 快取的檔案清單，把 `CACHE` 的版本號加一。

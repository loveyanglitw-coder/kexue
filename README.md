# 科學符號

個人密碼記錄 App（GitHub Pages + Firebase）。

- 網址：https://loveyanglitw-coder.github.io/kexue/
- 任何人用 Email 與密碼註冊登入，每人一份自己的資料（Firestore `kexue/{uid}/…`，權限見 `firestore.rules`）。
- **所有資料在上傳前，都已在裝置上用「主密碼」以 AES‑256 加密**；Firebase 上只存加密後的內容，主密碼不會上傳。
- 可「加入主畫面」，沒有網路時也能打開、解鎖、查看（加密資料另外存在裝置上）。
- Firebase 設定在 `firebase-config.js`。推上 `main` 後由 GitHub Actions 自動發布。

## 同一個 repo 裡的其他 App

- 補助款：https://loveyanglitw-coder.github.io/kexue/buzhukuan/ （`buzhukuan/` 資料夾，資料存在 Firestore `buzhukuan/{uid}/…`）

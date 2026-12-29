# 貝貝豹煉金實驗室 | Baobao Alchemy Lab

A browser-based, gamified focus timer and study companion. Built with HTML, CSS, JavaScript and Canvas. 基於大一讀書計時網頁作品的重構，將計時、介面及互動邏輯模組化，保留原始版面與六種配色。

## Features

- 正向計時：從 00:00:00 起算，支援開始、停止、重置與各主題獨立儲存。
- 3 小時與 6 小時逐步解鎖煉金道具。
- 六種主題、角色介紹、展示登入、訪客入口、退出動畫。
- Canvas 原始貝貝豹造型、頁面內打字互動、白噪音循環播放。
- RWD、localStorage、純前端無須後端或 API 金鑰。

## Run

下載 repository 後解壓縮，雙擊 `index.html`，或在資料夾執行：

```bash
python -m http.server 8000
```

開啟 http://localhost:8000，任意暱稱搭配展示咒語 `study`，或直接訪客進入。此登入只是本機展示，不是安全認證。

## Structure

- `index.html` — page structure
- `style.css` — original six-theme visual system and responsive layout
- `app.js` — navigation, Canvas renderer, audio, local state, interactions
- `timer.js` — pure count-up timer logic
- `tests/` — timer and simulated DOM tests
- `assets/` — mascot and experiment props; original mask and generated noise

## Test

```bash
node tests/timer.test.cjs
node tests/app.test.cjs
```

計時與模擬 DOM 測試通過。實際瀏覽器尚需測試。

## Assets & private edition

貝貝豹原素材由專案作者提供，沿用原圖與遮罩，未重繪。圖像公開再利用權利仍需確認。本 repo 暫不附帶授權尚未確認的官方生賀圖或原始白噪音；本機版完整功能可透過以下可選檔案恢復：

- `assets/albedo-birthday.jpg`：個人版生賀插圖，來源 [HoYoWiki](https://wiki.hoyolab.com/pc/genshin/entry/47)，© COGNOSPHERE。
- `assets/white-noise-original.mp3`：個人版原始音訊。

上面兩個路徑已加入 .gitignore；預設播放程式生成的白噪音（MP3），缺少生賀圖時使用原配色背景。請勿在未確認授權之前再分發素材。

Related project: [Baobao Desktop Pet](https://github.com/steffi1020/baobao-desktop-pet).

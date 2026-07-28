# 材料清單 PWA

目前版本：**v0.1.4**

版本規則：功能新增提升 minor 版本，錯誤修正提升 patch 版本；每次更新會同步更新 `VERSION`、介面版本號、Service Worker 快取版本，並建立 Git tag。

獨立的手機優先 Web PWA 原型：拍照／上傳商品標籤，擷取文字後分類為廠商、品名、規格、數量、金額與單價；可語音或文字修改，資料保存在手機瀏覽器並可匯出 JSON / Excel 相容 CSV。

## 啟動

直接用任何靜態伺服器開啟本資料夾即可，例如：

```bash
npx serve .
```

瀏覽器需使用 HTTPS（localhost 例外）才能使用相機、語音辨識與安裝 PWA。

OCR 使用瀏覽器載入的 Tesseract.js；若離線或 CDN 無法連線，仍可貼上／輸入標籤文字後進行分類。

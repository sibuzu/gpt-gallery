---
name: gallery-import
description: 在 gpt-gallery 的 Gallery 專案匯入或整理分享圖片，依各圖庫規則查重並減少模型上下文用量。
---

# Gallery 圖片匯入

先確認實際 Gallery 獨立 Git 根目錄，讀取其 AGENTS.md 及適用規則。按分享或合理批次處理，長對話累積大量舊內容時另開對話並攜帶必要狀態。依任務難度選可用模型與推理程度，保留圖片、提示詞、順序及驗證要求。

匯入手機截圖時，先辨識並移除圖片上下的手機狀態列、黑邊及導覽列，只保留完整圖片主體；不要改變或重繪主體。保留原始檔，記錄來源及裁切處理，並檢查輸出沒有遺留介面或裁掉圖片內容。

Gallery1 依其 AGENTS.md 從分享末張向前查找，以本圖庫的內容 SHA-256 確認既有邊界；使用者明確選圖時依其指示。可用 `python3 ~/.codex/skills/gallery-import/scripts/find_duplicate.py --gallery REPO/images CANDIDATE...` 以程式查找相同檔案，含尚未提交的本圖庫圖片。只輸出候選與匹配路徑，不把檔案內容或全部圖庫清單送入模型。記錄實際檢查範圍，未檢查前段保持推定。其他 Gallery 採自己的去重規則。

長時間下載、建置與 Git 交付以固定程式運作並保留結果；工具輸出只讀取必要摘要與錯誤，避免反覆短間隔呼叫模型等待。使用者授權 commit／push 時，使用 `~/.codex/skills/codex-efficient-git/SKILL.md` 的背景腳本，明確指定本次路徑，等待程式完成並核驗結果，不派模型子代理執行或反覆輪詢 Git。

<div align="center">

<img src="assets/banner.svg" alt="ModernReader" width="100%"/>

</div>

## 示範 · Demo

<div align="center">

<img src="assets/demo.svg" alt="示範 · Demo" width="820"/>

</div>

```mermaid
flowchart LR
    A[Markdown / EPUB] --> B[語意解構]
    B --> C[認知節奏分析]
    C --> D[語音導讀]
    C --> E[感官回饋]
```



**Language:** [![中文](https://img.shields.io/badge/繁體中文-繁體中文版-0ea5e9?style=flat-square&logo=readme&logoColor=white)](README.md) [![English](https://img.shields.io/badge/English-English-f59e0b?style=flat-square&logo=readme&logoColor=white)](README.en.md)

> **Read with Rhythm. Feel the Words.**
> Turn long-form reading into a multi-sensory, rhythm-driven experience — comprehension, pacing, and emotion, aligned.

[![Demo](https://img.shields.io/badge/Live%20Demo-Online-38BDF8?style=flat-square)](https://tewei02.github.io/ModernReader/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=flat-square&logo=docker&logoColor=white)](https://github.com/TeWei02/ModernReader/blob/main/Dockerfile)
[![PWA](https://img.shields.io/badge/PWA-Yes-5A0FC8?style=flat-square&logo=pwa&logoColor=white)](https://github.com/TeWei02/ModernReader)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://github.com/TeWei02/ModernReader)
[![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)](https://github.com/TeWei02/ModernReader)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://github.com/TeWei02/ModernReader/blob/main/LICENSE)
[![Hackathon Finalist](https://img.shields.io/badge/2026%20Cross-Strait%20Entrepreneurship%20Competition-Finalist-22c55e?style=flat-square)](https://github.com/TeWei02/ModernReader)

---

## 論文與預印本 · Papers & Preprints

五篇研究論文已於 Figshare 公開發布（預印本，**非同行評審**；模擬與實測在文中分開標明，AI 輔助已揭露）。作者 Te-Wei Ko，Modern Tech, Tainan, Taiwan。ORCID [0009-0003-1348-3558](https://orcid.org/0009-0003-1348-3558)。

| 論文 | DOI |
| :--- | :--- |
| Universal Compilation: A Unified Framework for Cross-Species Signal Translation via a Programmable Matter Interface | [10.6084/m9.figshare.35387482](https://doi.org/10.6084/m9.figshare.35387482) |
| A Programmable Matter Tactile Interface: Piezoelectric Array Shape Rendering for Non-Visual Reading | [10.6084/m9.figshare.35387794](https://doi.org/10.6084/m9.figshare.35387794) |
| Tactile Chart Reading: An Information-Theoretic Model of Chart Comprehension on Refreshable Tactile Displays | [10.6084/m9.figshare.35387863](https://doi.org/10.6084/m9.figshare.35387863) |
| Energy Extraction from a Discrete Time Crystal: A Floquet Model and Its Efficiency Limits | [10.6084/m9.figshare.35387914](https://doi.org/10.6084/m9.figshare.35387914) |
| Can a Photon That Never Arrives Change a Molecule? A Null-Test Bench for Counterfactual Photochemistry | [10.6084/m9.figshare.35387968](https://doi.org/10.6084/m9.figshare.35387968) |

### 純軟體實測（2026-12-18，真跑數字）

- **萬物編譯**：Sharma et al. 2024 抹香鯨 coda 真實數據 8,719 筆，前六類 6,648 筆，kNN 分類準確率 **0.980**（balanced acc 0.927）、最近質心 0.808。分類準不證明語意翻譯，跨物種語意對齊仍缺配對真值。
- **觸覺圖表**：Open-Meteo ERA5 台南 2025 全年逐時氣象 n=8,760，96×40 呈現日均溫 R² **0.960**；二階高度（binary pin）R² 全為負、不可用，多階高度是必要條件。論文模擬值偏樂觀，已據實對照。
- **效能**：觸覺一幀 96×40 中位 **0.265 ms**（VM 實測），遠低於模擬致動刷新週期 11.5 ms，瓶頸在硬體不在軟體。手機/MCU 實機延遲未量。
- 硬體五項指標（行程位移、刷新率、致動電壓、循環耐久、圖表理解提升）仍未量測，產品仍為 PoC。

## Why ModernReader?

Reading long text is exhausting. Your eyes fatigue, your mind wanders, and plain TTS sounds like a robot reading a manual.

**ModernReader** is a multi-sensory AI reading system built on the **CRA model (Comprehension-Rhythm-Affect)** — it synchronizes what you *see*, what you *hear*, and what you *feel* into a breathing, rhythm-aware reading flow. Built for deep readers, students, and anyone with attention or visual fatigue who deserves a calmer way to read.

🏆 Finalist — 2026 Cross-Strait (Straits) Entrepreneurship Competition

---

## ✨ Features

| Feature | What it does |
|---|---|
| 📥 Multi-format ingestion | Import **Markdown / EPUB / TXT**, parsed by a dedicated TypeScript core |
| 🎙️ Rhythm-driven voice guide | **ElevenLabs TTS** integration + local **gTTS/ffmpeg** ambient podcast generation |
| 💗 Emotion-aware reading | Emotion tagging & analysis over **joy / sadness / anger / fear / surprise / disgust** (EN & ZH), plus a **CoreML LSTM** pipeline accelerated by Apple Neural Engine (`EmotionLSTM.mlpackage`) |
| 🧠 AI summary & generation | FastAPI endpoints `/analyze_image` & `/generate_content` — **Google Vision OCR + GPT-4**, with graceful degradation fallback |
| 🎛️ Multi-sensory orchestration | **5 Agents** (Orchestrator / Reader / Emotion / Device / Memory) + **7 Connectors**, mapping emotions to TTS / haptics / ambient cues |
| 📱 Everywhere | **PWA** web app + desktop demo + **Capacitor** mobile shell |
| 🐳 Ship it | **Docker** + CI/CD workflow out of the box |

---

## 🏗 Architecture — The CRA Model

**C**omprehension · **R**hythm · **A**ffect — three layers working together:

```
┌─────────────────────────────────────────────────────────┐
│                    ModernReader Core                    │
├──────────────┬─────────────┬──────────────────────────┤
│ Comprehension│    Rhythm    │         Affect            │
│  parsing /   │  pacing &    │  emotion analysis &       │
│  structure   │  TTS timing  │  multi-sensory mapping    │
└──────────────┴──────────────┴─────────────────────────┘
        ▲                ▲                 ▲
        └── Orchestrator ─┴─ 5 Agents ──┴── 7 Connectors ─┘
                 emotion → TTS / haptics / ambient
```

- **Comprehension** — content parsing, structure extraction, AI-assisted summarization
- **Rhythm** — reading pacing control, rhythm-aware TTS, ambient audio mixing
- **Affect** — keyword & LSTM-based emotion detection, mapped to sensory output

Full design: [`ARCHITECTURE.md`](https://github.com/TeWei02/ModernReader/blob/main/ARCHITECTURE.md) · [`docs/PRODUCT_VISION.md`](https://github.com/TeWei02/ModernReader/blob/main/docs/PRODUCT_VISION.md)

---

## 🚀 Quick Start

```bash
# Docker (recommended)
docker compose up --build

# Local development — see QUICK_START.md for full setup
```

📖 Step-by-step: [`QUICK_START.md`](https://github.com/TeWei02/ModernReader/blob/main/QUICK_START.md)

### Prerequisites

| 方式 | 需求 |
|---|---|
| Docker | Docker 20.10+（含 `docker compose`） |
| 本地開發 | Node.js 20+、npm |

啟動後預設位在 `http://localhost:3000`，可匯入 Markdown / EPUB / TXT 閱讀，並啟用語音朗讀、情緒標記與 AI 摘要。

---

## 🧰 Tech Stack

Python · TypeScript · FastAPI · SQLite · CoreML · GPT-4 · Google Vision · ElevenLabs · gTTS · ffmpeg · PWA · Capacitor · Docker · GitHub Actions

| Layer | Tech |
|---|---|
| Backend | Python · FastAPI · SQLite |
| Frontend | TypeScript · PWA · Capacitor (mobile) |
| AI/NLP | CoreML LSTM · GPT-4 · Google Vision OCR · affective computing |
| Speech | ElevenLabs · gTTS · ffmpeg |
| Ops | Docker · docker-compose · GitHub Actions |

---

## 🗺 Roadmap

- [x] Multi-format ingestion & rhythm TTS
- [x] Emotion tagging + CoreML emotion pipeline
- [x] AI summary / content generation with fallback
- [ ] Attention-focused UI modes (visual rhythm interface)
- [ ] Deeper multi-sensory output (haptics / ambient devices)
- [ ] Learning-assist AI companion

*See [`CHANGELOG.md`](https://github.com/TeWei02/ModernReader/blob/main/CHANGELOG.md) for release history.*

---

## 🤝 Contributing

Star it ⭐, open an issue 💬, or send a PR 🚀 — see [`CONTRIBUTING.md`](https://github.com/TeWei02/ModernReader/blob/main/CONTRIBUTING.md).

**Docs:** [`ARCHITECTURE.md`](https://github.com/TeWei02/ModernReader/blob/main/ARCHITECTURE.md) · [`IMPLEMENTATION.md`](https://github.com/TeWei02/ModernReader/blob/main/IMPLEMENTATION.md) · [`QUICK_START.md`](https://github.com/TeWei02/ModernReader/blob/main/QUICK_START.md) · [`docs/`](https://github.com/TeWei02/ModernReader/tree/main/docs)

---

## 硬體狀態 · Hardware status (2026-12-18)

淘寶訂單清單（主人提供）：PZT5 超薄壓電片圓片 10×0.1 全電極 ×8（浙江神镭，主人確認已到貨）、高透明壓克力板 3 mm 200×200 mm ×5（到貨狀態待確認）、3J 雙面導電銅箔膠帶 0.05×20 mm×20 m、進口 6N137 ×5（圓形白片主人說應該是光耦，待確認）、QFN20 轉 DIP20 轉接板 ×2、鎳鈦合金線（訂單 0.05 mm×1 m，照片標籤 Φ0.8 mm，以實物標籤為準，規格不一致待確認）、特軟矽膠線 30 AWG 多色。磁性表座與長尾夾預計 12/24 送達、尚未到；DigiKey 四項（DRV2700×2、DRV2667×3、0.1Ω 電阻×5、TE 薄膜×2）確認沒有訂到，驅動 IC 未訂購。狀態：淘寶零件部分到貨，台架尚未組裝、未通電、未量測；五項指標仍未量測。 不宣稱已組裝或已量測。

Parts arrived on 2026-12-18 (photo on the lab page). The bench is **not yet assembled, powered, or measured**; the five hardware metrics remain unmeasured.


## 📄 License

MIT © Te-Wei Ko (柯德瑋)

# 🚀 SyncFlow Elite - Premium Productivity Engine (Chrome Extension Based)

**SyncFlow Elite** is a sophisticated full-stack productivity analytics platform. It bridges a high-performance **Chrome Extension** with a modern **Glassmorphism Dashboard** to track, analyze, and visualize your digital workflow in real-time.

---

## ✨ Key Features
* **Real-time Activity Scanning:** Automatically captures active tab durations and switch events with millisecond precision.
* **Smart Categorization:** An automated engine that sorts domains (e.g., GitHub, ChatGPT, Wikipedia, Claude) into 'Focus' assets.
* **Elite UI/UX:** A fully responsive dashboard featuring a sleek Glassmorphism design with a seamless Light/Dark mode toggle.
* **Interactive Analytics:** Powered by Chart.js to provide dynamic Focus Distribution (Doughnut) and Activity Intensity (Smooth Line Trend) charts.
* **Granular Time Tracking:** Displays time in `h`, `m`, and `s` (seconds) to ensure total accuracy and eliminate "0m" confusion.

## 🛠️ Tech Stack
* **Frontend:** HTML5, Tailwind CSS, Chart.js (Data Visualization).
* **Backend:** Node.js, Express.js.
* **Database:** MongoDB (Activity logs and time-series data storage).
* **Middleware:** **CORS** (Essential for stable communication between the Extension and Local Server).
* **Extension:** Chrome Extension API (Manifest V3).

---

## 📂 Project Structure
```text
/SyncFlow-Elite
├── /backend        # Node.js API & MongoDB Logic
├── /extension      # Chrome Extension (The Tracking Engine)
├── /frontend       # Premium Dashboard UI
└── README.md       # Project documentation






Aapka **SyncFlow Elite** project ab finalize ho chuka hai. GitHub par behtareen impression jamaane ke liye ye raha aapka complete, professional aur structured **README.md** file ka content.

Ise copy karke apne project ki `README.md` file mein paste kar dein:

---

# 🚀 SyncFlow Elite - AI Productivity Dashboard

**SyncFlow Elite** ek premium productivity engine hai jo ek powerful **Chrome Extension** aur ek modern **Glassmorphism Dashboard** ko aapas mein connect karta hai. Ye real-time mein aapke web browsing habits ko track karta hai aur "Focus" vs "Casual" usage mein categorize karke aapka efficiency score nikaalta hai.

## ✨ Features

* **Real-time Scanning:** Browser extension active tab aur switch events ko turant scan karta hai.
* **Smart Categorization:** Automated engine domains (GitHub, ChatGPT, Wikipedia, etc.) ko 'Productive' assets mein sort karta hai.
* **Elite UI/UX:** Dashboard mein Light aur Dark mode ka support hai jo user preference ke hisaab se adjust hota hai.
* **Visual Analytics:** Chart.js ka use karke Focus Distribution (Doughnut) aur Activity Intensity (Line) charts draw kiye gaye hain.
* **Granular Time Tracking:** Time ko `h`, `m`, aur `s` (seconds) mein accurately dikhaya jata hai taaki 0m wala confusion na ho.

## 🛠️ Tech Stack

* **Frontend:** HTML5, Tailwind CSS, Chart.js (Visualization logic).
* **Backend:** Node.js, Express.js.
* **Database:** MongoDB (Activity logs storage).
* **Middleware:** **CORS** (Frontend aur Extension ke beech stable communication ke liye).
* **Extension:** Chrome Extension API (Manifest V3).

## 📂 Project Structure

```text
/SyncFlow-Elite
├── /backend        # Node.js API & MongoDB Logic
├── /extension      # Chrome Extension (Tracking Engine)
├── /frontend       # Glassmorphism Dashboard (UI)
└── README.md       # Project Documentation

```
/SyncFlow-Elite
├── /backend
│   ├── server.js          (Main API & MongoDB Logic)
│   ├── package.json       (Deps: express, mongoose, cors)
│   └── .gitignore         (Ignore node_modules)
├── /extension
│   ├── manifest.json      (Manifest V3 Config)
│   ├── background.js      (Tab Tracking & Data Send)
│   └── popup.html         (Quick View UI)
└── /frontend
    ├── index.html         (Glassmorphism Dashboard)
    └── script.js          (Real-time Chart & Sync Logic)


```


## 🚀 Installation & Setup

### 1. Backend Setup

1. `backend` folder mein jayein: `cd backend`
2. Dependencies install karein: `npm install express mongoose cors`
3. Server start karein: `node server.js`

### 2. Extension Setup

1. Chrome browser mein `chrome://extensions/` kholein.
2. **Developer Mode** ON karein.
3. **Load Unpacked** par click karke `extension` folder select karein.

### 3. Dashboard View

1. `frontend/index.html` ko kisi bhi browser mein kholein.

## 📊 Logic & Categorization

Backend `focusKeywords` logic ka use karta hai. Agar domain mein keywords jaise `github`, `chatgpt`, `wikipedia`, ya `google gravity` milte hain, toh data **Productive** categorize hota hai, warna **Unproductive**.

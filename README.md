#  SyncFlow Elite - Premium Productivity Engine (Chrome Extension Based)

**SyncFlow Elite** is a sophisticated full-stack productivity analytics platform. It bridges a high-performance **Chrome Extension** with a modern **Glassmorphism Dashboard** to track, analyze, and visualize your digital workflow in real-time.

---

##  Key Features
* **Real-time Activity Scanning:** Automatically captures active tab durations and switch events with millisecond precision.
* **Smart Categorization:** An automated engine that sorts domains (e.g., GitHub, ChatGPT, Wikipedia, Claude) into 'Focus' assets.
* **Elite UI/UX:** A fully responsive dashboard featuring a sleek Glassmorphism design with a seamless Light/Dark mode toggle.
* **Interactive Analytics:** Powered by Chart.js to provide dynamic Focus Distribution (Doughnut) and Activity Intensity (Smooth Line Trend) charts.
* **Granular Time Tracking:** Displays time in `h`, `m`, and `s` (seconds) to ensure total accuracy and eliminate "0m" confusion.

##  Tech Stack
* **Frontend:** HTML5, Tailwind CSS, Chart.js (Data Visualization).
* **Backend:** Node.js, Express.js.
* **Database:** MongoDB (Activity logs and time-series data storage).
* **Middleware:** **CORS** (Essential for stable communication between the Extension and Local Server).
* **Extension:** Chrome Extension API (Manifest V3).

---

##  Project Structure
```text
/SyncFlow-Elite
├── /backend        # Node.js API & MongoDB Logic
├── /extension      # Chrome Extension (The Tracking Engine)
├── /frontend       # Premium Dashboard UI
└── README.md       # Project documentation

Including Files...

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

##  Installation & Setup

### 1. Backend Configuration

1. **Navigate** to the backend directory:
`cd backend`
2. **Install Dependencies**: Run the following command to install the essential packages (Express, Mongoose, and CORS):
`npm install express mongoose cors`
3. **Launch the Server**: Start the API engine:
`node server.js`
*(The server will initialize on `http://localhost:5000`)*

### 2. Extension Deployment

1. Open the **Chrome Browser** and navigate to `chrome://extensions/`.
2. Enable **Developer Mode** using the toggle in the top-right corner.
3. Click the **Load Unpacked** button.
4. Select your project's `extension` folder from the file picker.

### 3. Dashboard Access

1. Locate the `frontend/index.html` file.
2. Open it in any modern web browser to view your live analytics.

---

##  Logic & Categorization Engine

The system utilizes a specialized **`focusKeywords`** matching logic within the backend.

* **Productive Assets**: If a visited domain contains specific keywords such as `github`, `chatgpt`, `wikipedia`, or `google gravity`, the session is automatically categorized as **Productive**.
* **Unproductive/Casual**: Any activity on domains not matching the focus list is labeled as **Unproductive**, allowing for a clear distinction between deep work and distractions.

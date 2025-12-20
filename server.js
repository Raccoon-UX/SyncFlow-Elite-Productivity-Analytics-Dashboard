const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
mongoose.connect('mongodb://127.0.0.1:27017/productivityDB')
    .then(() => console.log("✅ Database Connected!"))
    .catch(err => console.log("❌ DB Error:", err));

const Activity = mongoose.model('Activity', new mongoose.Schema({
    domain: String,
    duration: Number,
    category: String,
    timestamp: { type: Date, default: Date.now }
}));

// YAHAN HAI JASOOS (DEBUGGER)
app.post('/api/track', async (req, res) => {
    try {
        const { domain, duration } = req.body;
        
        // 1. Check karein ki productive sites match ho rahi hain ya nahi
        // server.js mein focusKeywords ko update karein
        const focusKeywords = [
                "github", "chatgpt", "wikipedia", "docs", "stackoverflow", 
                "linkedin", "v0", "claude", "openai" // 'openai' add kiya
        ];
        let category = "Unproductive";

        // Convert domain to lowercase for safe matching
        if (focusKeywords.some(kw => domain.toLowerCase().includes(kw))) {
            category = "Productive";
        }

        // 2. TERMINAL MEIN PRINT KAREIN (Ye batayega ki server ko kya mila)
        console.log(`📥 RECIEVED: ${domain} | Time: ${duration}s | Result: ${category.toUpperCase()}`);

        const newEntry = new Activity({ domain, duration, category });
        await newEntry.save();
        res.status(200).json({ success: true });
    } catch (error) {
        console.log("❌ Error saving data:", error);
        res.status(500).json({ error: "Fail" });
    }
});

app.get('/api/stats', async (req, res) => {
    const activities = await Activity.find();
    let prod = 0, unprod = 0, breakdown = {};
    
    activities.forEach(act => {
        if (act.category === "Productive") prod += act.duration;
        else unprod += act.duration;
        breakdown[act.domain] = (breakdown[act.domain] || 0) + act.duration;
    });

    res.json({ productive: prod, unproductive: unprod, siteBreakdown: breakdown });
});

app.listen(5000, () => console.log("🚀 Server Ready on Port 5000"));
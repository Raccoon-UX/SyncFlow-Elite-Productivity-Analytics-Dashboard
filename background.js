let activeTabUrl = null;
let startTime = Date.now();

// Jab bhi tab change ho ya naya tab khule
chrome.tabs.onActivated.addListener(async (activeInfo) => {
    await saveTime(); // Purana tab ka time save karo
    const tab = await chrome.tabs.get(activeInfo.tabId);
    if (tab.url) {
        activeTabUrl = new URL(tab.url).hostname;
        startTime = Date.now();
        console.log("Abhi tum yahan ho:", activeTabUrl);
    }
});

async function saveTime() {
    if (activeTabUrl) {
        const duration = Math.round((Date.now() - startTime) / 1000); // Seconds mein convert
        if (duration < 1) return; // 1 sec se kam track mat karo

        try {
            await fetch('http://localhost:5000/api/track', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    domain: activeTabUrl,
                    duration: duration
                })
            });
            console.log(`Saved: ${activeTabUrl} for ${duration}s`);
        } catch (err) {
            console.error("Server se connect nahi ho paya!");
        }
    }
}
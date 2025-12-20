let focusChartInstance = null;
let intensityChartInstance = null;

// --- THEME LOGIC START ---
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// 1. Check saved theme on load
if (localStorage.getItem('theme') === 'dark') {
    htmlElement.classList.add('dark');
    themeToggle.checked = true;
} else {
    htmlElement.classList.remove('dark');
    themeToggle.checked = false;
}

// 2. Toggle Event Listener
themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        htmlElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        htmlElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
    // Chart color update karne ke liye dashboard refresh force karein
    updateDashboard();
});
// --- THEME LOGIC END ---

// Purana wala hata kar ye naya function dalein
   function formatTime(seconds) {
    if (seconds === 0 || !seconds) return "0s";
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    let res = "";
    if (hours > 0) res += `${hours}h `;
    if (minutes > 0) res += `${minutes}m `;
    if (secs > 0 || res === "") res += `${secs}s`; // 0m ki jagah hamesha seconds dikhayega
    return res.trim();
}

async function updateDashboard() {
    try {
        const res = await fetch('http://localhost:5000/api/stats');
        const data = await res.json();

        // Check current theme for chart colors
        const isDark = htmlElement.classList.contains('dark');
        const textColor = isDark ? '#cbd5e1' : '#475569'; // Light gray vs Dark gray
        const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';

        const p = data.productive || 0;
        const u = data.unproductive || 0;
        const total = p + u;
        const score = total > 0 ? Math.round((p / total) * 100) : 0;

        document.getElementById('effText').innerText = score + "%";
        document.getElementById('prodText').innerText = formatTime(p);
        document.getElementById('unprodText').innerText = formatTime(u);

        // --- CHART 1: PIE CHART ---
        const ctxFocus = document.getElementById('focusChart').getContext('2d');
        if (focusChartInstance) focusChartInstance.destroy();

        const focusData = total === 0 ? [1, 1] : [p, u];
        // Dark mode mein gray circle alag, Light mode mein alag
        const emptyColor = isDark ? '#374151' : '#e2e8f0'; 
        const focusColors = total === 0 ? [emptyColor, emptyColor] : ['#6366f1', '#f43f5e'];

        focusChartInstance = new Chart(ctxFocus, {
            type: 'doughnut',
            data: {
                labels: ['Productive', 'Distraction'],
                datasets: [{
                    data: focusData,
                    backgroundColor: focusColors,
                    borderWidth: 0,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '75%',
                plugins: { legend: { display: false } }
            }
        });

        // --- CHART 2: LINE CHART ---
        const ctxIntensity = document.getElementById('intensityChart').getContext('2d');
        if (intensityChartInstance) intensityChartInstance.destroy();

        const gradient = ctxIntensity.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(99, 102, 241, 0.5)');
        gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');

        let lineData = data.hourlyData || [0,0,0,0,0,0,0,0];
        if (p > 0 && (!data.hourlyData || data.hourlyData.every(v => v === 0))) {
            lineData = [p*0.1, p*0.3, p*0.7, p*0.5, p*0.8, p*0.6, p*0.9, p];
        }

        intensityChartInstance = new Chart(ctxIntensity, {
            type: 'line',
            data: {
                labels: ['9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM'],
                datasets: [{
                    data: lineData,
                    borderColor: '#6366f1',
                    backgroundColor: gradient,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: isDark ? '#1a1b2e' : '#ffffff',
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    y: { 
                        beginAtZero: true, 
                        grid: { color: gridColor },
                        ticks: { color: textColor }
                    },
                    x: { 
                        grid: { display: false },
                        ticks: { color: textColor }
                    }
                }
            }
        });

        // --- TABLE UPDATE ---
        const tableBody = document.getElementById('siteTable');
        tableBody.innerHTML = '';
        const sites = data.siteBreakdown || {};
        
        Object.entries(sites)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .forEach(([domain, time]) => {
                const isProd = ["github", "chatgpt", "wikipedia", "docs"].some(k => domain.includes(k));
                const badgeClass = isProd ? "bg-indigo-500/20 text-indigo-500" : "bg-rose-500/20 text-rose-500";
                // Table text color based on theme is handled by CSS classes (dark:text-white)
                
                const row = `
                    <tr class="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                        <td class="py-3 pl-2 font-medium">${domain}</td>
                        <td class="py-3 text-gray-500 dark:text-gray-400 font-mono">${formatTime(time)}</td>
                        <td class="py-3">
                            <span class="px-2 py-1 rounded text-[10px] font-bold uppercase ${badgeClass}">
                                ${isProd ? 'Focus' : 'Casual'}
                            </span>
                        </td>
                    </tr>
                `;
                tableBody.innerHTML += row;
            });

    } catch (e) { console.log("Syncing..."); }
}

setInterval(updateDashboard, 5000);
updateDashboard();
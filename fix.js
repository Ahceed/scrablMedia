const fs = require("fs");
let content = fs.readFileSync("auth.html", "utf8");
content = content.replace(/<!-- LOADING SCREEN \(Initially hidden\) -->[\s\S]*?<\/div>\s*<\/div>\s*/, "");
content = content.replace(/\/\/ --- LOADING SEQUENCE ---[\s\S]*?\n        \}\s*/, `// --- LOADING SEQUENCE ---
        function startLoadingSequence() {
            window.location.href = "dashboard.html";
        }`);
fs.writeFileSync("auth.html", content, "utf8");
console.log("Fixed");
const fs = require("fs");
let content = fs.readFileSync("auth.html", "utf8");
content = content.replace(/window\.location\.href = "dashboard"\.html";\s*}\s*\}\);/s, `window.location.href = "dashboard.html";
        }`);
fs.writeFileSync("auth.html", content, "utf8");
console.log("Fixed close");
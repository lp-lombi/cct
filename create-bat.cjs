const fs = require("fs");
const path = require("path");

const batContent = `@echo off
setlocal
set "currentDir=%~dp0"
set "htmlFile=file:///%currentDir%index.html"
set "htmlFile=%htmlFile:\\=/%"
start "" "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe" --app="%htmlFile%"
endlocal
`;

const outputPath = path.join(__dirname, "dist", "app.bat");

fs.writeFileSync(outputPath, batContent, "utf8");
console.log("✅ Script .bat generado en dist/abrir-app.bat");

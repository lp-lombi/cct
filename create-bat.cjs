const fs = require("fs");
const path = require("path");

const currentVersion = process.env.npm_package_version;

console.log(`📦 Generando script .bat para la versión ${currentVersion}`)

const batContent = `@echo off
setlocal
set "currentDir=%~dp0"
set "htmlFile=file:///%currentDir%ayudin-${currentVersion}.html"
set "htmlFile=%htmlFile:\\=/%"
start "" "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe" --app="%htmlFile%"
endlocal
`;

const outputPath = path.join(__dirname, "dist", "app.bat");

// renombrar el index.html
const indexPath = path.join(__dirname, "dist", "index.html");
const newIndexPath = path.join(__dirname, "dist", `ayudin-${currentVersion}.html`);
fs.renameSync(indexPath, newIndexPath);

fs.writeFileSync(outputPath, batContent, "utf8");
console.log("✅ Script .bat generado en dist/abrir-app.bat");

const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        if (fs.statSync(dirPath).isDirectory()) {
            walkDir(dirPath, callback);
        } else {
            callback(dirPath);
        }
    });
}

const targetFiles = [];
walkDir(path.join(__dirname, 'src'), function(filePath) {
    if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
        targetFiles.push(filePath);
    }
});

for (let filePath of targetFiles) {
    let content = fs.readFileSync(filePath, 'utf8');
    let modified = content;
    
    // Dark backgrounds
    modified = modified.replace(/from-\[#0c0c2e\]/g, 'from-background');
    modified = modified.replace(/via-\[#0e1a4a\]/g, 'via-background\/90');
    modified = modified.replace(/to-\[#03033b\]/g, 'to-background\/80');
    modified = modified.replace(/bg-slate-900/g, 'bg-background');
    modified = modified.replace(/from-\[#342d9e\]/g, 'from-primary\/20');
    modified = modified.replace(/to-\[#03033b\]/g, 'to-background');
    modified = modified.replace(/bg-\[#03033b\]/g, 'bg-background');
    modified = modified.replace(/bg-\[#0c0c2e\]/g, 'bg-background');
    
    // Text Colors
    modified = modified.replace(/text-\[#71eaff\]/g, 'text-secondary');
    modified = modified.replace(/text-slate-900/g, 'text-foreground');
    modified = modified.replace(/text-slate-800/g, 'text-foreground');
    modified = modified.replace(/text-\[#27272A\]/g, 'text-foreground');
    modified = modified.replace(/text-slate-600/g, 'text-muted-foreground');
    modified = modified.replace(/text-slate-400/g, 'text-muted-foreground');
    modified = modified.replace(/text-gray-400/g, 'text-muted-foreground');
    
    // Light Backgrounds
    modified = modified.replace(/bg-slate-50/g, 'bg-muted\/50');
    modified = modified.replace(/bg-blue-50/g, 'bg-muted');
    modified = modified.replace(/bg-cyan-50/g, 'bg-muted');
    modified = modified.replace(/bg-\[#EAF4FB\]/g, 'bg-muted');
    modified = modified.replace(/from-blue-50/g, 'from-muted');
    modified = modified.replace(/to-cyan-50/g, 'to-muted\/50');
    modified = modified.replace(/bg-blue-100/g, 'bg-secondary\/30');
    modified = modified.replace(/bg-cyan-100/g, 'bg-secondary\/30');
    modified = modified.replace(/bg-\[#bed9f4\]/g, 'bg-secondary');
    
    // Primary colors
    modified = modified.replace(/bg-blue-600/g, 'bg-primary');
    modified = modified.replace(/bg-blue-500/g, 'bg-primary');
    modified = modified.replace(/bg-indigo-500/g, 'bg-primary');
    modified = modified.replace(/bg-\[#0059BB\]/g, 'bg-primary');
    modified = modified.replace(/bg-\[#2980CE\]/g, 'bg-primary');
    modified = modified.replace(/text-\[#2980CE\]/g, 'text-primary');
    modified = modified.replace(/text-blue-600/g, 'text-primary');
    modified = modified.replace(/text-blue-500/g, 'text-primary');
    
    // Secondary colors
    modified = modified.replace(/bg-\[#62aeff\]/g, 'bg-secondary');
    modified = modified.replace(/bg-\[#6DD5FA\]/g, 'bg-secondary');
    modified = modified.replace(/text-\[#6DD5FA\]/g, 'text-secondary');
    modified = modified.replace(/bg-cyan-400/g, 'bg-secondary');
    
    // Borders
    modified = modified.replace(/border-slate-100/g, 'border-border');
    modified = modified.replace(/border-blue-100/g, 'border-border');
    modified = modified.replace(/border-blue-500\/30/g, 'border-primary\/30');
    modified = modified.replace(/border-blue-500\/50/g, 'border-primary\/50');
    modified = modified.replace(/border-blue-500\/20/g, 'border-primary\/20');
    
    // SVG Fills
    modified = modified.replace(/fill="#F1F3F5"/g, 'className="fill-background"');
    modified = modified.replace(/fill="#00C2FF"/g, 'className="fill-primary"');
    
    if (modified !== content) {
        fs.writeFileSync(filePath, modified, 'utf8');
        console.log('Updated: ' + filePath);
    }
}

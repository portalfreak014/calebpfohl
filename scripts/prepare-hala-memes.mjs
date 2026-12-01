import {readdirSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const folder=fileURLToPath(new URL('../arabic/assets/memes/hala/',import.meta.url));
const output=fileURLToPath(new URL('../arabic/data/hala-memes.json',import.meta.url));
const pattern=/^[\w .()-]+\.(png|jpe?g|webp|avif|gif)$/i;
const files=existsSync(folder)?readdirSync(folder).filter(name=>pattern.test(name)).sort():[];
mkdirSync(new URL('../arabic/data/',import.meta.url),{recursive:true});
writeFileSync(output,JSON.stringify(files,null,2)+'\n');
console.log(`Hala memes: ${files.length} file(s) found`);

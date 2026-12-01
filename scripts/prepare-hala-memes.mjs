import {readdirSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const pattern=/^[\w .()-]+\.(png|jpe?g|webp|avif|gif)$/i;
mkdirSync(new URL('../arabic/data/',import.meta.url),{recursive:true});
for(const [mode,folderPath,outputPath] of [['Hala','../arabic/assets/memes/hala/','../arabic/data/hala-memes.json'],['Chaos','../arabic/assets/memes/','../arabic/data/chaos-memes.json']]){
  const folder=fileURLToPath(new URL(folderPath,import.meta.url));
  const files=existsSync(folder)?readdirSync(folder,{withFileTypes:true}).filter(entry=>entry.isFile()&&pattern.test(entry.name)).map(entry=>entry.name).sort():[];
  writeFileSync(fileURLToPath(new URL(outputPath,import.meta.url)),JSON.stringify(files,null,2)+'\n');
  console.log(`${mode} memes: ${files.length} file(s) found`);
}

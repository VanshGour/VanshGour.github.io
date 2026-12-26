const fs = require('node:fs');
fs.mkdirSync('dist', {recursive:true});
for (const file of ['index.html','icon.svg','vansh.png','Vansh_Gour_Resume.pdf']) {
  fs.copyFileSync(file,'dist/'+file);
}

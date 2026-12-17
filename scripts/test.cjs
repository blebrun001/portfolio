const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const root = path.resolve('_site');
function files(dir) { return fs.readdirSync(dir,{withFileTypes:true}).flatMap(d=>d.isDirectory()?files(path.join(dir,d.name)):[path.join(dir,d.name)]); }
const context = {window:{}}; vm.createContext(context);
for (const name of ['bloom-data.js','captions.js']) vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),context);
const images=context.window.portfolioBloomImages, captions=context.window.portfolioCaptions;
assert.equal(new Set(images.map(i=>i.id)).size, images.length, 'duplicate image IDs');
for(const image of images) {
  for(const name of ['src','thumbnail']) assert(fs.existsSync(path.join(root,image[name].split('?')[0])), `missing ${image[name]}`);
  for(const lang of ['fr','es','ca']) assert(captions[lang][image.id],`missing ${lang}: ${image.id}`);
}
for(const file of files(root).filter(f=>f.endsWith('.html'))) {
  const html=fs.readFileSync(file,'utf8');
  for(const match of html.matchAll(/(?:href|src|srcset)=["']([^"']+)["']/g)) {
    const url=match[1]; if(/^(?:[a-z]+:|\/\/|#|data:)/i.test(url)) continue;
    const target=path.resolve(path.dirname(file),decodeURIComponent(url.split(/[?#]/)[0]));
    assert(fs.existsSync(target),`${file}: missing ${url}`);
  }
  if(file.includes('/categories/')) {
    for(const match of html.matchAll(/data-image-id="([^"]+)"/g)) assert(images.some(i=>i.id===match[1]), `unknown ID ${match[1]}`);
  }
}
for(const dir of ['images','images/mobile']) for(let i=1;i<=40;i++) assert(fs.existsSync(path.join(root,dir,`buste_${String(i).padStart(2,'0')}.webp`)));
console.log(`Validated ${images.length} images, translations, frames and local links.`);

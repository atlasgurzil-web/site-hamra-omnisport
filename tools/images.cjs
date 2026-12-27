// Run from the site root. The generated assets are committed for static hosting.
const sharp = require('sharp')
const fs = require('node:fs')
async function build(){
 fs.mkdirSync('assets',{recursive:true})
 for (const w of [48,96,180,192,512]){
  await sharp('logo.png').resize(w,w,{fit:'contain',background:'#fff'}).png().toFile('assets/icon-'+w+'.png')
 }
 for (const w of [960,1920]){
  await sharp('hamra.png').resize(w).webp({quality:85}).toFile('assets/hero-'+w+'.webp')
 }
 await sharp('hamra.png').resize(1200,630,{position:'right'}).jpeg({quality:88}).toFile('assets/partage.jpg')
 for(const f of fs.readdirSync('sports').filter(x=>x.endsWith('.jpg'))){
  await sharp('sports/'+f).rotate().resize({width:520,withoutEnlargement:true}).webp({quality:80}).toFile('assets/'+f.replace('.jpg','.webp'))
 }
}
build().catch(err=>{console.error(err);process.exitCode=1})

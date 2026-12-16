const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
const js=require('esbuild').buildSync({entryPoints:['main.jsx'],bundle:true,minify:true,write:false,legalComments:'inline',define:{'process.env.NODE_ENV':'"production"'}}).outputFiles[0].text
let fonts=['inter-latin','cairo-arabic'].map(n=>'@font-face{font-family:'+n.split('-')[0]+';font-weight:100 1000;src:url(data:font/woff2;base64,'+fs.readFileSync('node_modules/@fontsource-variable/'+n.split('-')[0]+'/files/'+n+'-wght-normal.woff2').toString('base64')+') format("woff2")}').join('')
let notices=['@fontsource-variable/cairo','@fontsource-variable/inter','lucide-react','react','react-dom'].map(n=>{let dir='node_modules/'+n+'/';return read(dir+fs.readdirSync(dir).find(f=>/^license/i.test(f)))}).join('\n')
fs.writeFileSync('../Start.html','<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LevelLab | AI 414</title><style>'+fonts+read('style.css')+'</style><body style="margin:0"><div id="root"></div><script>'+js.replaceAll('</script','<\\/script')+'</script><!--'+notices+'--></body></html>')


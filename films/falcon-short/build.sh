#!/bin/sh
cd "$(dirname "$0")" && cat world_base_aflaj.js world_falcon.js > world.js && ../../.venv/bin/python assemble.py times.json index.html && node -e "
const fs=require('fs');const h=fs.readFileSync('index.html','utf8');const js=h.split('<script type=\"module\">')[1].split('</script>')[0];
try{new Function(js.replace(/^import .*$/m,'').replace(/await /g,''));console.log('syntax ok')}catch(e){console.log('SYNTAX',e.message)}"

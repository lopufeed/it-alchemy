from pathlib import Path
import re,zipfile
web=Path('web')
h=(web/'index.html').read_text('utf8')
g=(web/'game.js').read_text('utf8')
c=(web/'styles.css').read_text('utf8')
h=h[:h.index('    <button class="dev-trigger"')]+h[h.index('  </body>'):]
g=g[:g.index('  function renderDevElements')]+g[g.index('  function renderUndiscoveredElements'):]
g=g[:g.index('  devTrigger.addEventListener')]+g[g.index('  quizClose.addEventListener'):]
g=re.sub(r'^  const dev.*?;\n|^    renderDevElements\(\);\n','',g,flags=re.M)
assert 'devDialog' not in g and 'renderDevElements' not in g
c=c.replace("url('./assets/lab-work-mat-v2.png')","none").replace("url('./assets/engineer-desk.png')","none")
assets=set(re.findall(r"""\./(assets/[\w./-]+\.(?:webp|wav|ttf|png))""",g+h+c))
names=dict(re.findall(r'    (\d+): "([\w-]+.webp)"',g))
ids=re.findall(r'^    (\d+): \{ name:',g,re.M)
assert len(ids)==24
for i in ids: assets.add('assets/elements-final/'+names.get(i,i+'-bench.webp'))
with zipfile.ZipFile('IT-Alchemy.zip','w',zipfile.ZIP_DEFLATED) as z:
 for k,v in [('index.html',h),('game.js',g),('styles.css',c)]:z.writestr(k,v)
 for path in sorted(assets):z.write(web/path,path)
print(len(assets),Path('IT-Alchemy.zip').stat().st_size)

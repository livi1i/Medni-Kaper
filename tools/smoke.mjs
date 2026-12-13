import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const url=process.env.MEDNY_BASE_URL || 'http://127.0.0.1:8173';
const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL});
try{
for(const width of [320,390,768,1440]){
  const context=await browser.newContext({viewport:{width,height:900},hasTouch:width<=390});
  const page=await context.newPage();
  const failed=[];
  page.on('response',r=>{if(r.status()>=400)failed.push(r.url());});
  await page.goto(url);
  await page.evaluate(async()=>{for(const image of document.images)image.loading='eager';await Promise.all([document.fonts.ready,...Array.from(document.images,img=>img.decode())]);});
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  assert.deepEqual(failed,[]);
  assert.equal(await page.locator('html').getAttribute('lang'),'ru');
  const header=page.locator('.site-header');
  const backdrop=()=>header.evaluate(el=>getComputedStyle(el,'::before').backgroundColor);
  const initial=await backdrop();
  assert.equal(await header.evaluate(el=>getComputedStyle(el).position),'fixed');
  const menu=page.getByRole('button',{name:'Меню'});
  if(await menu.isVisible()){
    await menu.focus();
    await menu.press('Enter');
    assert(await page.locator('nav').isVisible());
    await menu.press('Escape');
    assert(!await page.locator('nav').isVisible());
    await menu.blur();
  }
  await page.evaluate(()=>window.scrollTo(0,440));
  await page.waitForFunction(()=>document.querySelector('.site-header').classList.contains('is-scrolled'));
  await page.waitForFunction(()=>getComputedStyle(document.querySelector('.site-header'),'::before').backdropFilter==='blur(10px)');
  assert.notEqual(await backdrop(),initial);
  assert.equal(Math.round((await header.boundingBox()).y),0);
  const label=page.locator('.brand .brand-name');
  const headerLink=page.locator('.brand');
  const hitBox=await headerLink.boundingBox();
  await page.mouse.move(width-19,25);
  if(width>390){
    await page.waitForFunction(()=>getComputedStyle(document.querySelector('.brand-name')).transform!=='matrix(1, 0, 0, 1, 0, 0)');
    assert.deepEqual(await headerLink.boundingBox(),hitBox);
    await page.mouse.move(width-19,220);
    await page.waitForFunction(()=>getComputedStyle(document.querySelector('.brand-name')).transform==='matrix(1, 0, 0, 1, 0, 0)');
  } else {
    assert.equal(await label.evaluate(el=>getComputedStyle(el).transform),'matrix(1, 0, 0, 1, 0, 0)');
  }

  const nav=page.locator('nav a[href="#contact"]');
  if(await menu.isVisible())await menu.press('Enter');
  await nav.press('Enter');
  await page.waitForURL('**/#contact');
  assert(await page.locator('#contact h2').evaluate(el=>el.getBoundingClientRect().top>document.querySelector('.site-header').getBoundingClientRect().bottom));
  const buttons=page.locator('main a.button');
  for(const button of await buttons.all()){
    const href=await button.getAttribute('href');
    assert(['tel:+79532331616','https://t.me/PANDI_KO'].includes(href));
    assert(await button.evaluate(el=>el.offsetHeight>=44&&getComputedStyle(el).textDecorationLine==='none'));
  }
  const action=page.locator('.contact .parchment');
  await action.focus();
  assert(await action.evaluate(el=>el.matches(':focus-visible')&&getComputedStyle(el).outlineStyle==='solid'));
  await action.blur();
  if(width>390){
    await action.hover();
    await page.waitForFunction(()=>new DOMMatrix(getComputedStyle(document.querySelector('.contact .parchment')).transform).m42<=-2);
    assert.equal(await action.evaluate(el=>getComputedStyle(el).textDecorationLine),'none');
  }
  await page.locator('.site-footer a').click();
  await page.waitForURL('**/#top');
  assert.equal(await page.evaluate(()=>scrollY),0);
  await page.locator('summary').first().press('Enter');
  assert(await page.locator('details').first().evaluate(details=>details.open));
  await page.locator('details').evaluateAll(nodes=>nodes.forEach(node=>node.open=true));
  const wrap=await page.locator('.hero-plan,.other .card p,.questions p,.call-link,.contact-phone').evaluateAll(nodes=>nodes.map(el=>{
    const lines=new Map();
    const walk=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
    let text;
    while(text=walk.nextNode())for(let i=0;i<text.length;i++){
      const rect=document.createRange();rect.setStart(text,i);rect.setEnd(text,i+1);
      const top=Math.round(rect.getBoundingClientRect().top);
      lines.set(top,(lines.get(top)||'')+text.data[i]);
    }
    return [...lines.values()].map(s=>s.trim()).filter(Boolean);
  }));
  assert(wrap.every(lines=>lines.every(line=>line!=='ТО.'&&!line.endsWith('Провожу')&&!line.endsWith('объём'))));
  assert(wrap.filter(lines=>lines.some(s=>s.startsWith('+7'))).every(lines=>lines.join(' ')==='+7 953 233-16-16'));
  console.log(width+': header, focus, anchors, hover/touch, links, FAQ and Russian lines',JSON.stringify(wrap));
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.mouse.move(width-19,25);
  assert.equal(await label.evaluate(el=>getComputedStyle(el).transform),'none');
  assert.equal(await action.evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
  if(width>390){
    await action.hover();
    assert.equal(await action.evaluate(el=>getComputedStyle(el).transform),'none');
  }
  const missing=await page.goto(url+'/test/missing/deep');
  assert.equal(missing.status(),404);
  assert.equal(await page.locator('main a[href="/"]').count(),1);
  await context.close();
}
}finally{await browser.close();}



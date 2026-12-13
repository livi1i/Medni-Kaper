import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const baseUrl = process.env.MEDNY_BASE_URL || 'http://127.0.0.1:8173';
const browser=await chromium.launch({channel:process.env.PLAYWRIGHT_CHANNEL});
try{
  for(const width of [320,390,768,1440]){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const bad=[];
    page.on('response',response=>{if(response.status()>=400)bad.push(response.url());});
    await page.goto(baseUrl+'/#about');
    await page.waitForURL(baseUrl+'/');
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
    assert(await page.locator('#about').evaluate(el=>el.getBoundingClientRect().top>=70));
    const header=page.locator('.site-header');
    const brand=header.locator('.brand');
    const firstBox=await brand.boundingBox();
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.mouse.move(width-22,24);
    assert.deepEqual(await brand.boundingBox(),firstBox);
    assert.equal(await brand.evaluate(el=>getComputedStyle(el.firstElementChild).transform),'none');
    assert.equal(await header.locator('a[href="https://t.me/PANDI_KO"]').count(),1);
    assert.equal(await header.locator('a[href="tel:+79532331616"]').count(),1);
    assert.equal(await header.locator('.vk-button').getAttribute('href'),null);
    const vkUrl=page.url();
    const headerVk=header.getByRole('button',{name:'ВКонтакте'});
    await headerVk.press('Enter');
    assert.equal(page.url(),vkUrl);
    assert.equal(await page.getByRole('status').textContent(),'Ссылка ВКонтакте пока не добавлена.');
    const contactVk=page.locator('#contact').getByRole('button',{name:'ВКонтакте'});
    await contactVk.press('Space');
    assert.equal(page.url(),vkUrl);
    assert.equal(await page.getByRole('status').textContent(),'Ссылка ВКонтакте пока не добавлена.');
    const photo=page.locator('.hero-visual');
    await photo.filter({has:page.locator('img')}).evaluate(el=>el.querySelector('img').decode());
    await page.waitForFunction(()=>document.querySelector('.hero-visual').dataset.state==='ready');
    assert.match(await photo.evaluate(el=>getComputedStyle(el,'::after').filter),/blur/);
    assert.equal(await photo.locator('img').evaluate(el=>getComputedStyle(el).filter),'none');
    for(const action of await page.locator('.parchment').all()){
      const texture=()=>action.evaluate(el=>{
        const css=getComputedStyle(el,'::before');
        return [css.backgroundColor,css.backgroundImage];
      });
      const base=await texture();
      await action.hover();
      await action.evaluate(el=>Promise.all(el.getAnimations().map(anim=>anim.finished.catch(()=>{}))));
      assert.deepEqual(await texture(),base);
      assert(await action.evaluate(el=>{
        const movement=new DOMMatrix(getComputedStyle(el).transform);
        return movement.a>1 && movement.m42<0;
      }));
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.equal(await action.evaluate(el=>getComputedStyle(el).transform),'none');
      await page.emulateMedia({reducedMotion:'no-preference'});
    }
    await page.emulateMedia({reducedMotion:'reduce'});
    const menu=page.getByRole('button',{name:'Меню'});
    for(const section of ['about','service','faq','contact']){
      if(await menu.isVisible())await menu.press('Enter');
      await page.locator('#navigation a[href="#'+section+'"]').press('Enter');
      assert.equal(new URL(page.url()).hash,'');
      assert.equal(await page.locator(':focus').getAttribute('id'),section);
      const top=await page.locator('#'+section).evaluate(el=>el.getBoundingClientRect().top);
      assert(top>=70&&(section==='contact'?top<500:top<155),'Position of '+section+' at '+width+': '+top);
    }
    const footer=page.locator('.footer-nav');
    assert.deepEqual(await footer.locator('a').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),await page.locator('#navigation a').evaluateAll(links=>links.map(a=>a.getAttribute('href'))));
    for(const section of ['about','service','faq','contact']){
      const link=footer.locator('a[href="#'+section+'"]');
      await link.press('Enter');
      assert.equal(new URL(page.url()).hash,'');
      assert.equal(await page.locator(':focus').getAttribute('id'),section);
      const top=await page.locator('#'+section).evaluate(el=>el.getBoundingClientRect().top);
      assert(top>=70&&top<500);
    }
    const textures=await page.locator(':is(.service,.faq,.site-footer) .sheet-surface').evaluateAll(nodes=>nodes.map(el=>getComputedStyle(el).backgroundImage.match(/texture-[a-z]+\.webp/)?.[0]));
    assert.deepEqual(textures,['texture-paper.webp','texture-slate.webp','texture-walnut.webp']);
    assert.match(await page.locator('.hero-visual').evaluate(el=>getComputedStyle(el).maskImage),/linear-gradient/);
    assert(await page.getByText('© 2026 Все права защищены.',{exact:false}).isVisible());
    await page.getByRole('link',{name:'Наверх'}).click();
    assert.equal(await page.evaluate(()=>scrollY),0);
    assert.equal(new URL(page.url()).hash,'');
    assert.deepEqual(bad,[]);
    console.log(width+': stationary header, VK/Telegram, textured hover, clean URLs, keyboard, footer and overflow OK');
    const missing=await page.goto(baseUrl+'/test/missing/deep');
    assert.equal(missing.status(),404);
    assert.equal(await page.locator('main a[href="/"]').count(),1);
    await page.close();
  }
}finally{await browser.close();}

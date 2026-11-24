(() => {
  const examples = {
    drawer: ['打开抽屉','目标任务的适配器','指令要求打开柜子的中层抽屉。机器人加载开抽屉的 MDSPA，公共骨干保持固定。'],
    bottle: ['酱瓶入篮','物体任务适配器','指令要求把烧烤酱放入篮中。机器人加载酱瓶入篮的 MDSPA，继续使用相同的公共骨干。'],
    book: ['放书入架','长程任务适配器','指令要求将书放到收纳架后格。机器人加载放书入架的 MDSPA，先前技能的权重保持固定。']
  };
  const controls=[...document.querySelectorAll('[data-skill]')];
  controls.forEach(button=>button.addEventListener('click',()=>{
    const [name,adapter,caption]=examples[button.dataset.skill];
    document.querySelector('#skill-name').textContent=name;
    document.querySelector('#skill-adapter').textContent=adapter;
    document.querySelector('#skill-caption').textContent=caption;
    controls.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  }));
  const pages=['top','mechanism','results','forecast'], labels=['研究概览','技能适配','部署结果','执行预警'];
  const guide=document.querySelector('#guide'), launch=document.querySelector('#presentation'); let index=0;
  function go(n){
    index=Math.max(0,Math.min(n,pages.length-1));
    document.getElementById(pages[index]).scrollIntoView({block:'start'});
    document.querySelector('#current').textContent=(index+1)+' / '+pages.length+' · '+labels[index];
    document.querySelector('#prev').disabled=index===0;
    document.querySelector('#next').disabled=index===pages.length-1;
  }
  function end(){guide.hidden=true;document.body.classList.remove('guided');launch.focus({preventScroll:true});}
  launch.addEventListener('click',()=>{guide.hidden=false;document.body.classList.add('guided');go(0);document.querySelector('#next').focus({preventScroll:true});});
  document.querySelector('#close').addEventListener('click',end);
  document.querySelector('#prev').addEventListener('click',()=>go(index-1));
  document.querySelector('#next').addEventListener('click',()=>go(index+1));
  document.addEventListener('keydown',e=>{
    if(guide.hidden)return;
    if(e.key==='Escape'){end();return;}
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(index+(e.key==='ArrowRight'?1:-1));}
  });
})();

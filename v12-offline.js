export function initOffline(inRound=()=>false){
  if(!('serviceWorker' in navigator))return;
  const status=document.querySelector('#offlineStatus');
  const notice=document.querySelector('#updateNotice');
  const update=document.querySelector('#applyUpdate');
  let reloading=false;
  const reloadOnce=()=>{if(reloading){reloading=false;location.reload()}};
  const show=text=>{status.classList.toggle("ready",text.includes("完整校验"));status.textContent=text;status.classList.remove('hidden')};
  navigator.serviceWorker.addEventListener('controllerchange',reloadOnce);
  navigator.serviceWorker.addEventListener('message',event=>{
    if(event.data?.type==='OFFLINE_READY'&&event.data.release==='120200')show('离线题库已完整校验 · 学习记录保存在本机');
  });
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(registration=>{
    const waiting=()=>{
      const worker=registration.waiting;
      if(!worker)return;
      const channel=new MessageChannel();
      const clear=()=>{channel.port1.close();notice.classList.add('hidden')};
      worker.addEventListener('statechange',()=>{
        if(worker.state==='activated'||worker.state==='redundant')clear();
        if(worker.state==='activated')reloadOnce();
      });
      channel.port1.onmessage=({data})=>{
        if(registration.waiting!==worker)return;
        if(data==='120200'){clear();return}
        if(!/^\d{6}$/.test(data)||Number(data)<120200)return;
        notice.classList.remove('hidden');
        update.onclick=()=>{
          if(registration.waiting!==worker){clear();waiting();return}
          if(inRound()){show('这轮练习还未完成，请做完再更新。');return}
          reloading=true;update.disabled=true;update.textContent='正在更新…';
          worker.postMessage({type:'ACTIVATE'});
          setTimeout(()=>{
            if(!reloading)return;
            reloading=false;update.disabled=false;update.textContent='重新尝试更新';
            show('暂时未完成更新，可以继续学习。');
          },10000);
        };
      };
      worker.postMessage({type:'VERSION'},[channel.port2]);
    };
    waiting();
    const observe=worker=>{
      worker?.addEventListener('statechange',()=>{
        if(worker.state==='installed'){
          waiting();if(!navigator.serviceWorker.controller)show('当前版本的离线文件已完整校验并保存。');
        }else if(worker.state==='redundant')show('离线更新未完成，当前页面可联网使用。请联网刷新后再试。');
      });
    };
    observe(registration.installing);
    registration.addEventListener('updatefound',()=>observe(registration.installing));
  }).catch(()=>show('当前浏览器未建立离线包；请保持联网使用。学习记录请定期导出。'));
}

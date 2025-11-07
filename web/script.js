document.addEventListener('DOMContentLoaded', ()=> {
  const bgm = document.getElementById('bgm');
  // auto play if allowed
  try{ bgm.play().catch(()=>{}); }catch(e){}
  document.getElementById('connect').addEventListener('click', ()=>{
    const nick = document.getElementById('nick').value || 'Player';
    // show loading then open samp:// link to start SAMP client if device supports
    document.getElementById('connect').innerText='Conectando...';
    setTimeout(()=>{
      // prefer explicit samp url scheme if client supports
      const ip = '188.165.192.24:5644';
      const sampUri = `samp://${ip}`;
      // try open via window.location (webview will forward to SAMP mobile if registered)
      window.location.href = sampUri;
      // fallback: open http link to server info page (if not handled)
      setTimeout(()=> {
        window.location.href = 'https://discord.gg/HpfsBAd7q6';
      },1500);
    },900);
  });
});

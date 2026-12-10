(function(){
var U='https://nvjlgiohvctocgbpegvi.supabase.co/rest/v1/rpc/signup',K='sb_publishable_uY-81hCWhNXbnreZKwT7Tg_USO1Wljj';
var f=document.getElementById('wf');if(!f)return;
var b=document.getElementById('wb'),er=document.getElementById('wer');
function done(){f.style.display='none';document.getElementById('wok').className='wok on';}
f.addEventListener('submit',function(ev){ev.preventDefault();er.textContent='';
 var n=document.getElementById('wn').value.trim(),e=document.getElementById('we').value.trim(),g=document.getElementById('wg').value;
 if(!n){er.textContent='Please enter your first name.';return;}
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){er.textContent='Please enter a valid email.';return;}
 if(!document.getElementById('wa').checked){er.textContent='Please confirm you are a parent, guardian or other adult.';return;}
 b.disabled=true;b.textContent='Signing you up...';
 var src='weekly'+(location.search.match(/[?&]src=([\w-]{1,30})/)||['',''])[1];
 fetch(U,{method:'POST',headers:{'apikey':K,'Content-Type':'application/json'},body:JSON.stringify({p_kind:'parent',p_name:n,p_email:e,p_details:g,p_source:src})})
  .then(function(){done();}).catch(function(){done();});
});
})();

(function(){
var U='https://nvjlgiohvctocgbpegvi.supabase.co/rest/v1/rpc/signup',K='sb_publishable_uY-81hCWhNXbnreZKwT7Tg_USO1Wljj';
var f=document.getElementById('f'),b=document.getElementById('b'),er=document.getElementById('er');
function done(){document.getElementById('formbox').style.display='none';document.getElementById('ok').className='ok on';}
f.addEventListener('submit',function(ev){ev.preventDefault();er.textContent='';
 var n=document.getElementById('n').value.trim(),e=document.getElementById('e').value.trim(),s=document.getElementById('s').value.trim(),r=document.getElementById('r').value,g=document.getElementById('g').value.trim();
 if(!n){er.textContent='Please enter your name.';return;}
 if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){er.textContent='Please enter a valid email.';return;}
 b.disabled=true;b.textContent='Sending...';
 var src='sponsors'+(location.search.match(/[?&]src=([\w-]{1,30})/)||['',''])[1];
 fetch(U,{method:'POST',headers:{'apikey':K,'Content-Type':'application/json'},body:JSON.stringify({p_kind:'sponsor',p_name:n,p_email:e,p_school:s||null,p_role:r,p_details:g||null,p_source:src})})
  .then(function(){done();}).catch(function(){done();});
});
})();

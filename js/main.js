(function(){
  var header=document.querySelector('.site-header');
  var toggle=document.querySelector('.nav-toggle');
  var nav=document.getElementById('site-nav');

  function onScroll(){header.classList.toggle('is-solid',window.scrollY>40)}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  function setNav(open){
    toggle.setAttribute('aria-expanded',open?'true':'false');
    nav.classList.toggle('is-open',open);
    document.body.style.overflow=open?'hidden':'';
    if(open) header.classList.add('is-solid');
    else onScroll();
  }
  toggle.addEventListener('click',function(){setNav(toggle.getAttribute('aria-expanded')!=='true')});
  nav.addEventListener('click',function(e){if(e.target.closest('a')) setNav(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape') setNav(false)});

  // Email signup: no backend yet. It validates the address and shows a friendly note, but sends nothing.
  // TODO: connect to an email service (or replace with a mailto: link) before launch.
  var form=document.getElementById('signup');
  var note=document.getElementById('signup-note');
  var input=document.getElementById('email');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    note.className='signup-note';
    if(!input.value||!input.checkValidity()){
      note.textContent='Please enter a valid email address.';
      note.classList.add('is-error');input.focus();return;
    }
    note.textContent='Thank you for your interest. Email signup isn’t switched on yet, so nothing was sent. Please check back soon.';
    note.classList.add('is-done');
    input.value='';
  });
})();

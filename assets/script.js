const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.topbar');if(toggle)toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});


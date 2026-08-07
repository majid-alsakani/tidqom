
(function(){var k='tidqom-theme',s=localStorage.getItem(k);if(s)document.documentElement.setAttribute('data-theme',s);
document.addEventListener('click',function(e){if(e.target.closest('.toggle')){var c=document.documentElement.getAttribute('data-theme')==='light'?'dark':'light';document.documentElement.setAttribute('data-theme',c);localStorage.setItem(k,c);}});})();

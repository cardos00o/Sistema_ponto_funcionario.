// app.js - com menu responsivo simples
function escapeHtml(s){ if(!s) return ''; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

document.addEventListener('DOMContentLoaded', function(){
  var toggle = document.getElementById('menuToggle');
  var menu = document.querySelector('nav ul');
  if(toggle){
    toggle.addEventListener('click', function(){
      menu.classList.toggle('open');
    });
  }
  // Fecha menu ao clicar em link
  document.querySelectorAll('nav a').forEach(function(link){
    link.addEventListener('click', function(){
      if(menu.classList.contains('open')) menu.classList.remove('open');
    });
  });
});

(function(){var n=function(e){e.preventDefault()};
document.addEventListener('contextmenu',n);document.addEventListener('dragstart',n);document.addEventListener('copy',n);
document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase(),m=e.ctrlKey||e.metaKey;
if(k==='f12'||(m&&(k==='s'||k==='u'||k==='p'))||(m&&e.shiftKey&&(k==='i'||k==='j'||k==='c')))e.preventDefault()})})();

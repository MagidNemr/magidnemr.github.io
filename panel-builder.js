(function() {
  function cleanHeader() {
    var items = document.querySelectorAll('a, button');
    for (var i = 0; i < items.length; i++) {
      var txt = (items[i].textContent || '').trim();
      if (txt.indexOf('العودة للتطبيق') !== -1) items[i].style.display = 'none';
      if (txt.indexOf('دخول محفظة') !== -1) items[i].textContent = '👤 دخول بمعرف Pi';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cleanHeader);
  else cleanHeader();
})();

/* Яндекс.Метрика: вставьте реальный числовой ID счётчика после его создания.
   Пока ID равен 0, сетевой код аналитики не загружается и данные никуда не отправляются. */
window.LICENCELAB_METRIKA_ID = 116135144;
(function () {
  var id = Number(window.LICENCELAB_METRIKA_ID);
  if (!Number.isSafeInteger(id) || id <= 0) return;
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();k=e.createElement(t);a=e.getElementsByTagName(t)[0];k.async=1;
  k.src=r;a.parentNode.insertBefore(k,a);})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");
  window.ym(id,"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});
})();

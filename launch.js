const appScript = document.createElement('script');
const showArabic = document.documentElement.lang === 'ar';
const signalReady = () => window.dispatchEvent(new Event('ishara-ready'));

appScript.src = showArabic ? 'app.js?v=about-1' : 'app.en.js?v=about-1';
appScript.onload = () => {
  if (typeof window.lessonDepth === 'undefined') {
    signalReady();
    return;
  }

  const upgrade = document.createElement('script');
  upgrade.src = 'upgrade.js?v=2';
  upgrade.onload = signalReady;
  upgrade.onerror = signalReady;
  document.body.append(upgrade);
};
appScript.onerror = () => {
  const status = document.createElement('p');
  status.setAttribute('role', 'alert');
  status.textContent = showArabic
    ? 'تعذّر تحميل المختبر. أعد تحميل الصفحة للمحاولة مرة أخرى.'
    : 'The lab could not load. Refresh the page to try again.';
  document.getElementById('app').replaceChildren(status);
};
document.body.append(appScript);

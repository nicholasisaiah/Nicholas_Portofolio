/**
 * Sets data-theme on <html> before first paint to avoid a flash of the wrong theme.
 * Order: saved choice in localStorage -> system preference -> light.
 * While the visitor has not made a choice, it keeps following the system setting.
 */
const script = `(function(){try{var d=document.documentElement,k="theme",m=window.matchMedia("(prefers-color-scheme: dark)"),s=localStorage.getItem(k);d.dataset.theme=s==="dark"||s==="light"?s:(m.matches?"dark":"light");m.addEventListener("change",function(e){if(!localStorage.getItem(k))d.dataset.theme=e.matches?"dark":"light"})}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

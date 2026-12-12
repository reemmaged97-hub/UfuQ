import Link from 'next/link';
import { LANG_KEY } from '@/lib/i18n';
import { InlineScript } from '@/components/InlineScript';

/**
 * "/" redirects to the visitor's saved language, else to /ar for Arabic browsers, else /en.
 * Static export has no server redirects, so this runs in the browser (noscript falls back to /en).
 */
const redirect = `(function(){var l;try{l=localStorage.getItem(${JSON.stringify(LANG_KEY)})}catch(e){}
if(l!=='ar'&&l!=='en'){var ls=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];l='en';
for(var i=0;i<ls.length;i++){var x=(ls[i]||'').toLowerCase();if(x.indexOf('ar')===0){l='ar';break}if(x.indexOf('en')===0){break}}}
location.replace(l+'/'+location.search+location.hash);})();`;

export default function RootPage() {
  return (
    <>
      <InlineScript html={redirect} />
      <noscript>
        <meta httpEquiv="refresh" content="0; url=en/" />
      </noscript>
      <p style={{ padding: 24 }}>
        <Link href="/en/">UFUQ STEEL — English</Link> · <Link href="/ar/" lang="ar" dir="rtl">أُفُق الستيل — العربية</Link>
      </p>
    </>
  );
}

'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import Script from 'next/script';
import { useEffect } from 'react';

export default function Mathjax() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // reformat the Math whenever the page changes
    window['MathJax']?.typeset();
  }, [pathname, searchParams]);

  return (
    <>
      <Script id="setup-mathjax" strategy="lazyOnload">
        {`
window.MathJax = {
  mml: {
    parseAs: 'html',                     // or 'xml'
    forceReparse: false,                 // true to serialize and re-parse all MathML
    verify: {                            // parameters controlling verification of MathML
      checkArity: false,                  //   check if number of children is correct
      checkAttributes: false,            //   check if attribute names are valid
      fullErrors: false,                 //   display full error messages or just error node
      fixMmultiscripts: true,            //   fix unbalanced mmultiscripts
      fixMtables: true                   //   fix incorrect nesting in mtables
    }
  }
};`}
      </Script>
      <Script
        crossOrigin="anonymous"
        src="https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/mml-chtml.min.js"
        strategy="lazyOnload"
      />
    </>
  );
}

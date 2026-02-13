import Script from 'next/script';

function CookieBanner() {
  return (
    <>
      <Script
        crossOrigin="anonymous"
        data-domain-script="7eaac65c-a7a6-48de-a840-1f0f78d1bfbf"
        src="https://cdn.cookielaw.org/scripttemplates/otSDKStub.js"
        strategy="lazyOnload"
      />
      <Script
        dangerouslySetInnerHTML={{ __html: 'function OptanonWrapper() {}' }}
        id="one-trust-fn"
      />
    </>
  );
}

export default CookieBanner;

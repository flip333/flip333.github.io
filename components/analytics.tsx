import Script from "next/script";

// Seguimiento. No renderiza nada hasta que definas las variables de entorno:
//   NEXT_PUBLIC_GA_ID      -> Google Analytics 4 (p. ej. G-XXXXXXXXXX)
//   NEXT_PUBLIC_CF_BEACON  -> token de Cloudflare Web Analytics (opcional; también
//                             se puede activar sin código desde el panel de Cloudflare)
export default function Analytics() {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const cf = process.env.NEXT_PUBLIC_CF_BEACON;

  return (
    <>
      {ga ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${ga}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${ga}', { anonymize_ip: true });`}
          </Script>
        </>
      ) : null}

      {cf ? (
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={`{"token": "${cf}"}`}
          strategy="afterInteractive"
        />
      ) : null}
    </>
  );
}

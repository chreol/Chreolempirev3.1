import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Script from "next/script";
import { CartProvider } from "@/context/CartContext";
import Layout from "@/components/Layout";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      {GA_MEASUREMENT_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_MEASUREMENT_ID}');`}
          </Script>
        </>
      ) : null}
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </CartProvider>
  );
}

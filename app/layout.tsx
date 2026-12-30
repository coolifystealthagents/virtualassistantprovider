import { Bricolage_Grotesque, DM_Sans, DM_Mono } from 'next/font/google';
import { AcrClient } from './acr-client';
import Script from 'next/script';
import './globals.css';
import './v3-shell.css';
import './contact-release.css';
import './atelier.css';
import OrbitMotion from './OrbitMotion';
import type { Metadata, Viewport } from 'next';
import { site } from './data';

import "./site-chrome-fixes.css";
import "./typography.css";

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display', display: 'swap' });
const body = DM_Sans({ subsets: ['latin'], variable: '--font-body', display: 'swap' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://virtualassistantprovider.com'),
  title: { default: 'Virtual Assistant Provider | Compare VA hiring options', template: '%s | Virtual Assistant Provider' },
  description: 'Plan a clear virtual assistant role, compare support options, and define the ownership and review boundaries needed for a reliable handoff.',
  openGraph: { title: 'Virtual Assistant Provider', description: 'Guides for choosing a VA provider and planning the first handoff.', url: 'https://virtualassistantprovider.com', siteName: 'Virtual Assistant Provider', type: 'website' },
  icons: { icon: '/icon.svg', shortcut: '/icon.svg', apple: '/icon.svg' },
};

export const viewport: Viewport = {
  themeColor: '#f6f0e8',
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        {children}
        <OrbitMotion />
        <AcrClient />
        <Script id="acr-tracker-config" strategy="beforeInteractive">{`window.ACR_TRACKER_CONFIG={siteId:'virtual-assistant-provider',endpoint:'/ingest/track',debug:false,funnelSteps:[{path:'/contact-us',step:1,label:'Form Page',event:'funnel_form_page'},{path:'/thank-you',step:2,label:'Form Submitted',event:'funnel_form_submitted'},{path:'/thanks-whats-next',step:3,label:'Next Steps Viewed',event:'funnel_booking_next_steps_view'}]};`}</Script>
        <Script src="https://acrtracking.stealthagents.us/v1/tracker.js" strategy="afterInteractive" />
        <Script
          id="databull-analytics"
          src="https://databull.stealthagents.us/js/script.js"
          data-website-id="dc_luvvx9fdd70jd2"
          data-domain="virtualassistantprovider.com"
          strategy="afterInteractive"
        />
      <PostCoverAssets /><Reader17 /></body>
    </html>
  );
}

import PostCoverAssets from "./PostCoverAssets";

import Reader17 from "./Reader17";

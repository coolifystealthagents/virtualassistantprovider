"use client";
import {usePathname} from "next/navigation";
import Script from "next/script";
export default function Reader17(){
 const path=(usePathname()||"").replace(/\/$/,"");
 return ["/services/sales-support-assistants", "/services/real-estate-assistants"].includes(path)?<><link rel="stylesheet" href="/service-media/guide17-1f46d585e.css"/><Script src="/service-media/reader17.js" strategy="afterInteractive" /></>:null;
}

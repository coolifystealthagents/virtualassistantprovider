import pages from "./pages.json";
import type { Metadata } from "next";
type Guide = {title:string;description:string;url:string;html:string;hero:string};
export const guides:Record<string, Guide> = pages;
export function guideMetadata(page:Guide):Metadata {
  return {title:{absolute:page.title+" | "+new URL(page.url).hostname.replace(/^www\./,"")},description:page.description,alternates:{canonical:page.url},openGraph:{title:page.title,description:page.description,url:page.url,images:[new URL(page.hero,page.url).href]}};
}
export function ServiceGuide({page}:{page:Guide}) {
  return <><link rel="stylesheet" href="/service-media/guide17-1f46d585e.css"/><div className="vc-ledger" data-service-guide="" dangerouslySetInnerHTML={{__html:page.html}} /></>;
}

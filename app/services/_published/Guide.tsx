import pages from "./pages.json";
import type { Metadata } from "next";
type Guide = {title:string;description:string;url:string;html:string};
export const guides:Record<string, Guide> = pages;
export function guideMetadata(page:Guide):Metadata {
  return {title:{absolute:page.title+" | "+new URL(page.url).hostname.replace(/^www\./,"")},description:page.description,alternates:{canonical:page.url},openGraph:{title:page.title,description:page.description,url:page.url}};
}
export function ServiceGuide({page}:{page:Guide}) {
  return <><link rel="stylesheet" href="/service-media/guide.css"/><div className="service-experience" data-service-guide="" dangerouslySetInnerHTML={{__html:page.html}} /></>;
}

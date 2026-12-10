import type {ReactNode} from "react";
const images:Record<string,string>={"/services/sales-support-assistants": "/service-photos/services--sales-support-assistants-1e6addfa.webp", "/services/real-estate-assistants": "/service-photos/services--real-estate-assistants-e152c707.webp"};
export const directoryPhoto=(slug:string)=>images["/services/"+slug];
export function DirectoryPhoto({src,fallback}:{src:string|undefined;fallback:ReactNode}){return src?<img src={src} width={1280} height={720} alt="" style={{width:"100%",height:"auto",objectFit:"cover"}}/>:fallback;}

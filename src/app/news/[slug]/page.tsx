import {news} from "../../news";
import {Post} from "../../site";
import {notFound} from "next/navigation";
const posts=news.filter(item=>!item.link);
export function generateStaticParams(){return posts.map(item=>({slug:item.id}))}
type Props={params:Promise<{slug:string}>};
async function article({params}:Props){const {slug}=await params;return posts.find(item=>item.id===slug)??notFound()}
export async function generateMetadata(props:Props){return {title:(await article(props)).title+"｜SPOTLIGHT Harmony"}}
export default async function Page(props:Props){return <Post item={await article(props)}/>}

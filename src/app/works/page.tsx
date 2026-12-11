import { Frame } from "../site";
export const metadata={title:"実績｜SPOTLIGHT Harmony"};
const works=[
 {category:"映画制作・上映",title:"ドキュメンタリー映画『残すということ』",text:"徳島県勝浦町の河川改修を前に、桜並木を守ってきた人々の声を記録しました。5月30日の上映会には118名が来場。その後、海陽町や喜楽苑でも上映しました。",url:"/film",label:"作品紹介へ　→"},
 {category:"広報・Web制作",title:"飲食店の情報発信を、店内で続けられるように",text:"徳島市の焼肉店で、SNSの運用とWebサイトの更新を支援しました。お品書きの価格や営業カレンダーをスタッフが更新できるよう管理画面を整え、操作手順をまとめました。"},
 {category:"アプリ開発",title:"チラシとInstagram投稿の制作アプリ",text:"店舗スタッフが日々の告知に使えるよう、チラシ制作用とInstagram投稿用のアプリを開発。現場で使い続けられるよう、操作方法とあわせて引き渡しました。"},
 {category:"教育・映像体験",title:"子ども映画づくり合宿",text:"子どもたちが物語を考え、仲間と役割を分担して一本の映画をつくる合宿を企画・運営しました。",url:"https://kodomo-eiga-gasshuku.inori-sp.chatgpt.site/",label:"活動記録を見る　↗"}
];
export default function Works(){
 return <Frame path="/works"><section className="vision portfolio">
 <p className="kicker">SELECTED WORKS</p><h1>実績</h1>
 <p>代表・山本晃大が法人設立前に手がけた仕事や、関連団体での活動を紹介します。</p>
 {works.map((w)=><article key={w.title}><div>{w.category}</div><div><h2>{w.title}</h2><p>{w.text}</p>{w.url&&<a className="detail" href={w.url}>{w.label}</a>}</div></article>)}
 <a className="detail" href="/contact">制作や広報について相談する　→</a>
 </section></Frame>
}

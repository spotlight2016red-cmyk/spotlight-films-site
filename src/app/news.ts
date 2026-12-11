// 設立確認後に公開する原稿。新しいお知らせは配列の先頭へ追加。
// 一般公開できるイベントサイトのURLが決まったら差し替え。
export const eventUrl: string = "/event";
// published は掲載、featured は冒頭への表示。配列の順が表示順。
// 掲載前に日付・表題・一般向けURLまたは本文を確認してください。
const articles = [
  {published:true, featured:true, id:"night", headline:"4月4日、勝浦の夜桜を舟と人力車から", date:"2026-12-16", category:"イベント", title:"勝浦町で「桜のナイトイベント（仮）」を開催予定です", link:eventUrl},
  {published:true, featured:true, id:"launch", headline:"合同会社 SPOTLIGHT Harmony 設立のお知らせ", date:"2026-12-16", category:"会社情報", title:"合同会社 SPOTLIGHT Harmony を設立しました", body:"2026年12月16日、徳島県勝浦町に合同会社 SPOTLIGHT Harmony を設立しました。これまで映画制作や地域の活動を通して出会い、支えてくださった皆さまに、心より感謝申し上げます。映像制作や広報の伴走支援を通じて、人や地域が自分たちの力で活動を続けられる仕組みをつくっていきます。", link:""},
  {published:true, featured:true, id:"kamojima", headline:"4月17日（土）鴨島町で『残すということ』上映会", date:"2026-12-16", category:"上映会", title:"4月17日（土）鴨島町で『残すということ』を上映します", body:"2027年4月17日（土）、徳島県吉野川市鴨島町で、勝浦町の桜並木と地域の人々の営みを記録したドキュメンタリー映画『残すということ』を上映します。会場名・上映時間・参加方法は、決まり次第こちらでご案内します。", link:""},
  {published:false, featured:true, id:"ningyo", date:"", category:"地域文化", title:"人形会館での新しい取り組み", headline:"人形会館での新しい取り組み", link:""},
  {published:false, featured:true, id:"camp", date:"", category:"教育", title:"子ども映画づくり合宿のご案内", headline:"子ども映画づくり合宿のご案内", link:"https://kodomo-eiga-gasshuku.vercel.app/"},
  {published:false, featured:true, id:"yoshii", date:"", category:"地域活動", title:"吉井小学校のクラウドファンディング", headline:"吉井小学校のクラウドファンディング", link:""}
];
export const news = articles.filter(a => a.published && a.date && (a.link || a.body));
export const topics = news.filter(a => a.featured);
// 正式受付開始時に、本番の申込先URLを設定。空欄では案内希望メールのみ。
export const bookingUrl: string = "";
export const inquiry = "mailto:info@spotlight-allone.com?subject="+encodeURIComponent("【案内希望】勝浦町 桜のナイトイベント 2027")+"&body="+encodeURIComponent("先行予約の受付が始まりましたら、このメールアドレスにご案内をお願いします。\n希望する体験（任意）：\n");

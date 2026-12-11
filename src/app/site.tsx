/* Full document navigation reinitializes the standalone topic and contact scripts on every visit. */
/* eslint-disable @next/next/no-html-link-for-pages */
import Script from "next/script";
import { topics, news, eventUrl, bookingUrl, inquiry } from "./news";

const links = [["/","ホーム"],["/news","お知らせ"],["/about","私たちについて"],["/projects","事業と活動"],["/works","実績"],["/company","会社概要"],["/contact","お問い合わせ"]];
export function Frame({path,children}:{path:string;children:React.ReactNode}){
 const menu = links.map(([url,label])=><a href={url} key={url} aria-current={path===url?"page":undefined}>{label}</a>);
 return <div className="shell min-h-screen bg-neutral-950 text-neutral-100">
 {path==="/" && <>{topics.length > 0 && <aside className="flash" aria-label="注目のお知らせ">
        <div className="flashwrap">
          <a className="toplabel" href="/news"><i/>TOPICS</a>
          <div className="items">{topics.map((a,i) =>
            <a className="topic" key={a.id} hidden={i!==0} href={a.link || "/news/"+a.id}>
              <time dateTime={a.date}>{a.date.replaceAll("-", ".")}</time>
              <span>{a.headline}　↗</span>
            </a>)}</div>
          {topics.length>1 && <div className="switches">
            <button aria-label="前のトピック">‹</button>
            <output aria-live="off">01 / {String(topics.length).padStart(2,"0")}</output>
            <button aria-label="次のトピック">›</button>
            <button aria-label="自動切替を停止">Ⅱ</button>
          </div>}
        </div>
      </aside>}
      <Script src="/topics.js" />
</>}
 <header className="sticky top-0 z-20 border-b border-white/10 bg-neutral-950/90 backdrop-blur">
 <div className="mast"><a className="brand" href="/">SPOTLIGHT <em>Harmony</em></a>
 <nav aria-label="メイン">{menu}</nav>
 <details><summary>メニュー</summary><nav aria-label="スマートフォン">{menu}</nav></details></div>
 </header>
 <main>{path!=="/" && <div className="crumb"><a href="/">ホーム</a>　/　{path.startsWith("/news/")?<a href="/news">お知らせ</a>:path==="/film"?<a href="/projects">事業と活動</a>:links.find(([url])=>url===path)?.[1] || "夜桜イベント"}</div>}{children}</main>
 <footer><div className="foot"><a href="/">© SPOTLIGHT Harmony</a><nav aria-label="フッター">{menu}</nav></div></footer></div>
}
function Posts({latest=false}:{latest?:boolean}){
 return <section className="updates mx-auto max-w-5xl px-6"><p className="kicker">NEWS</p><div className="newshead">{latest?<h2>お知らせ</h2>:<h1>お知らせ</h1>}{latest&&<a href="/news">一覧を見る　→</a>}</div>
 {(latest?news.slice(0,3):news).map(item=><a className="row" key={item.id} href={item.link||"/news/"+item.id}><time dateTime={item.date}>{item.date.replaceAll("-", ".")}</time><span>{item.category}</span><strong>{item.title}</strong><b>→</b></a>)}</section>
}
export function Post({item}:{item:typeof news[number]}){
 return <Frame path={"/news/"+item.id}><Section id={item.id} eyebrow={item.date.replaceAll("-",".")+"　"+item.category} title={item.title}><p>{item.body}</p>
 {item.id==="kamojima"&&<a className="detail" href="/film">映画の紹介を見る　→</a>}
 {item.id==="launch"&&<><p className="pt-4">代表社員　山本 晃大</p><a className="detail" href={eventUrl}>春の夜桜イベントを見る　→</a></>}
 </Section><NextLink href="/news" label="お知らせ一覧へ"/></Frame>
}
function NextLink({href,label}:{href:string;label:string}){return <div className="nextlink"><a href={href}>{label}　→</a></div>}
export function HomePage(){return <Frame path="/"><section id="sakura" className="night">
          <div className="mx-auto max-w-5xl px-6">
            <p className="kicker">KATSUURA  /  SAKURA NIGHT　2027</p>
            <h2>夜桜を、舟と人力車から。</h2>
            <p className="when">2027. 4. 4 <small>日</small>　18:00 – 21:00</p>
            <p>徳島県勝浦町で開催予定</p>
            <p className="story">舟に揺られて、水面に映る桜を眺める。<br/>人力車に乗って、花の下をゆっくり巡る。<br/>春の一夜を、記念の一枚とともに。</p>
            <a className="reserve" href={eventUrl}>イベント特設サイトへ　↗</a>
            <p className="note">夜桜クルーズ・夜の人力車の体験内容と予約情報</p>
          </div>
          <small className="credit">写真 © 吉本旭</small>
        </section>
        <Posts latest/><section className="hero px-6 py-20 md:py-28">
          <div className="mx-auto max-w-5xl">
            <p className="text-xs tracking-[0.3em] text-neutral-400">
              Katsuura, Tokushima
            </p>
            <h1
              className="mt-4 text-4xl tracking-wide md:text-6xl"
              style={{ fontWeight: 300 }}
            >
              SPOTLIGHT <em>Harmony</em>
            </h1>
            <p
              className="mt-6 max-w-2xl text-lg leading-[1.9] text-neutral-200 md:text-xl"
              style={{ fontWeight: 300 }}
            >
              物語に光を、人に可能性を。
              <br />
              成長と自立を生み出す仕組みを、徳島から。
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/about"
                className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-full bg-white/90 px-6 py-3 text-base font-medium text-neutral-950 shadow-sm transition-colors hover:bg-white sm:w-auto"
              >
                私たちについて　→
              </a>
              <a
                href="/projects"
                className="inline-flex min-h-12 w-full max-w-xs items-center justify-center rounded-full border border-white/15 bg-transparent px-6 py-3 text-base font-medium text-neutral-100 transition-colors hover:bg-white/5 sm:w-auto"
              >
                事業と活動を見る
              </a>
            </div>
          </div>
        </section>

        </Frame>}
export function NewsPage(){return <Frame path="/news"><Posts/><NextLink href="/contact" label="お問い合わせ"/></Frame>}
export function AboutPage(){
  return <Frame path="/about">
    <section className="vision" id="about">
      <p className="kicker">ABOUT US</p>
      <h1>物語に光を、人に可能性を。</h1>
      <p>映画を撮るときも、企業の広報をお手伝いするときも、まずはその土地で暮らす人、現場で働く人の話に耳を傾けます。何を大切にしてきたのか。これから何を残したいのか。そこから、私たちの仕事が始まります。</p>
      <div className="founder">
        <figure>
          <div className="portrait" role="img" aria-label="代表社員 山本晃大の写真" />
          <figcaption><small>代表社員</small>山本 晃大<em>Akihiro Yamamoto</em></figcaption>
        </figure>
        <div className="letter">
          <p className="kicker">代表メッセージ</p>
          <h2>人が、人らしくあるために。</h2>
          <p>小学校の教員として、子どもたちと向き合ってきました。映像制作者として、さまざまな人の人生や地域の営みに触れてきました。</p>
          <p>その中で、私が一貫して大切にしてきたことがあります。</p>
          <p>一人ひとりが、自分の可能性に気づき、自らの力で歩み始めること。</p>
          <p>SPOTLIGHT Harmonyは、そんな成長と自立を生み出す仕組みを、共につくっていく会社です。</p>
          <p className="sign">合同会社 SPOTLIGHT Harmony<br/>代表社員　山本 晃大</p>
        </div>
      </div>
      <div className="bio"><h2>プロフィール</h2><p>小学校教員を経て、映像制作の道へ。徳島県勝浦町を拠点に、地域の文化や暮らしを記録する映画制作、企業や地域の広報支援、子どもたちの映画づくりに取り組む。</p></div>
    </section>
    <NextLink href="/company" label="会社概要を見る"/>
  </Frame>
}
export function ProjectsPage(){return <Frame path="/projects"><Section id="projects" eyebrow="Our work" title="事業と関連する活動">
          <a className="detail worklink" href="/works">これまでの実績を見る　→</a>
          <div className="grid gap-5 md:grid-cols-2">
            <Card title="SPOTLIGHT Films">
              映画・映像制作<br />地域の祭りや暮らしを取材し、語り継ぎたい記憶を映像に残します。上映後に、世代を越えて語り合う場もひらきます。
              <a href="/film">映画『残すということ』へ →</a>
            </Card>
            <Card title="SPOTLIGHT Connect">
              企業・地域の広報支援<br />SNSの企画から撮影、投稿までを担当者と一緒に進めます。Webサイトやアプリの開発、生成AIを使った業務改善、地域イベントの企画・運営も支援します。
              <a href="https://spotlight-jisou.inori-sp.chatgpt.site/">広報の伴走支援を見る ↗</a>
              <a href="https://yorisoi-lp-ten.vercel.app/">アプリ開発事例「YORISOI」を見る ↗</a>
            </Card>
            <Card title="SPOTLIGHT Dream">
              関連団体（任意団体）<br />子どもたちが物語を考え、役割を決め、仲間と一本の映画を完成させる合宿を企画しています。
              <a href="https://kodomo-eiga-gasshuku.vercel.app/">映画づくり合宿の開催案内を見る ↗</a>
              <a href="https://kodomo-eiga-gasshuku.inori-sp.chatgpt.site/">これまでの活動を見る ↗</a>
            </Card>
            <Card title="SPOTLIGHT Farm">
              農業・みかん事業（将来構想）<br />家族が勝浦町で育ててきたみかんを出発点に、農業経営や、畑で収穫を体験できる機会を構想しています。
              <a href="https://yamamoto-mikan.vercel.app/">山本家のみかんを見る ↗</a>
            </Card>
          </div>
        </Section><NextLink href="/contact" label="お問い合わせ"/></Frame>}
export function FilmPage(){return <Frame path="/film"><Section id="current-film" eyebrow="Featured film" title="残すということ">
          <p>徳島県勝浦町。河川改修を前に、祖父たちの世代が植えた桜並木を見つめ直しました。人はなぜ、地域のために生きるのか。桜を守ってきた人たちの声をたどるドキュメンタリーです。</p>
          <a className="detail" href="https://nokosu-film.vercel.app/">映画の公式サイトへ ↗</a>
        </Section><NextLink href="/projects" label="事業と活動に戻る"/></Frame>}
export function CompanyPage(){return <Frame path="/company"><Section id="company" eyebrow="Company" title="合同会社 SPOTLIGHT Harmony">
          <dl className="grid gap-5 md:grid-cols-2">
            <DefinitionTerm label="代表社員" value="山本 晃大" />
            <DefinitionTerm label="本店所在地" value="徳島県勝浦郡勝浦町" />
            <DefinitionTerm label="設立日" value="2026年12月16日" />
            <DefinitionTerm label="資本金" value="10万円" />
          </dl>
        </Section><NextLink href="/contact" label="お問い合わせ"/></Frame>}
export function ContactPage(){return <Frame path="/contact"><section id="contact">
          <div className="contact-grid mx-auto max-w-5xl px-6">
            <div>
              <p className="kicker">CONTACT</p>
              <h1>お問い合わせ</h1>
              <p>映像制作や広報のご相談、<br/>上映会やイベントへのご質問など、<br/>お気軽にお聞かせください。</p>
              <a className="detail" id="direct" href="mailto:info@spotlight-allone.com">info@spotlight-allone.com ↗</a>
            </div>
            <form id="inquiry" method="post" action="/api/contact" data-send={Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.CONTACT_TO) ? "yes":"no"}>
              <div className="fields">
                <label>お名前<input name="person" autoComplete="name" required maxLength={80} placeholder="山田 太郎"/></label>
                <label>メールアドレス<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="mail@example.jp"/></label>
              </div>
              <label>お問い合わせ内容<textarea name="message" required rows={5} maxLength={2000} placeholder="ご相談やご質問をご記入ください。"/></label>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" hidden/>
              <p className="privacy">すべて必須です。ご入力いただいた情報は、お問い合わせへの対応にのみ使用します。</p>
              <div className="actions"><button disabled type="submit">入力内容を確認する　→</button><button hidden type="button">修正する</button></div>
              <p role="status" aria-live="polite"></p>
            </form>
          </div>
        </section>
        <Script src="/contact.js" />
      </Frame>}
export function EventPage(){return <Frame path="/event"><article id="event">
        <section className="night">
          <div className="mx-auto max-w-5xl px-6">
            <p className="kicker">KATSUURA SAKURA NIGHT</p>
            <h1>桜のナイトイベント（仮）</h1>
            <p className="when">2027. 4. 4 <small>日</small>　18:00 – 21:00</p>
            <p>徳島県勝浦町 ｜ 開催予定</p>
          </div><small className="credit">写真 © 吉本旭</small>
        </section>
        <div className="mx-auto max-w-5xl px-6 py-12">
          <div className="grid gap-8 md:grid-cols-2">
            <Card title="01　夜桜クルーズ">舟で桜並木を巡り、水辺で記念撮影。約15分の体験を予定しています。<br/>先行料金案　お一人 3,000円<br/>通常料金案　お一人 3,500円</Card>
            <Card title="02　夜の人力車">夜桜の下を人力車で往復。桜を背景に記念写真を撮影します。<br/>往復料金案　大人 3,000円<br/>小人（12歳以下）2,000円</Card>
          </div>
          <p className="story">開催内容・料金・乗車条件は調整中です。集合場所や雨天時の対応は、受付開始時にご案内します。</p>
            <a className="reserve" href={bookingUrl || inquiry}>{bookingUrl ? "体験を選んで申し込む" : "先行予約の案内を希望する"}　↗</a>
            {!bookingUrl && <p className="note">メールが開きます。送信後、受付開始時にご案内します。<br/>現在は予約開始前です。座席の確保や決済はありません。</p>}
        </div>
      </article></Frame>}
function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-white/10 px-6 py-20 md:py-24">
      <div className="mx-auto max-w-5xl">
        <p className="text-xs tracking-[0.3em] text-neutral-400">{eyebrow}</p>
        <h1
          className="mt-4 text-2xl leading-snug tracking-wide text-white md:text-3xl"
          style={{ fontWeight: 300 }}
        >
          {title}
        </h1>
        <div
          className="pt-8 text-lg leading-[1.9] text-neutral-200 md:text-xl md:leading-[1.9]"
          style={{ fontWeight: 300 }}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

function DefinitionTerm({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-5">
      <dt className="text-sm tracking-wide text-neutral-400">{label}</dt>
      <dd className="pt-2 text-lg text-neutral-100">{value}</dd>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="service rounded-2xl border border-white/10 bg-white/5 p-6">
      <h3 className="text-lg font-medium tracking-wide text-white">
        {title}
      </h3>
      <p className="pt-3 text-lg leading-[1.9] text-neutral-200">{children}</p>
    </div>
  );
}

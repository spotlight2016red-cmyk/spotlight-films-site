(() => {
  const form = document.querySelector("#inquiry");
  if (!form) return;
  const [go,back] = form.querySelectorAll("button");
  const fields = [...form.querySelectorAll("[required]")];
  const status = form.querySelector('[role="status"]');
  const direct = document.querySelector("#direct");
  const live = form.dataset.send === "yes" && location.protocol !== "file:";
  let review = false;
  go.disabled = false;
  function mode(on) {
    review = on;
    fields.forEach(f => {f.readOnly = on;});
    back.hidden = !on;
    go.textContent = !on ? "入力内容を確認する　→" : live ? "送信する　→" : "メールアプリを開く　↗";
    status.textContent = !on ? "" : live ? "内容をご確認のうえ、送信してください。" : "メールアプリで送信を完了してください。まだ送信されていません。";
  }
  back.onclick = () => {mode(false); fields[0].focus();};
  fields.forEach(f=>f.oninput=()=>f.setCustomValidity(""));
  form.onsubmit = async e => {
    e.preventDefault();
    if(go.disabled) return;
    if(!review){
      for (const f of fields) {
        f.value = f.value.trim();
        if(f.type==="email" && !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(f.value))
          f.setCustomValidity("メールアドレスをご確認ください。");
        if(!f.reportValidity()) return;
      }
      mode(true);return;
    }
    const data = Object.fromEntries(new FormData(form));
    if(!live){
      location.href=direct.href+"?subject="+encodeURIComponent("【SPOTLIGHT Harmony】お問い合わせ")+"&body="+encodeURIComponent([data.person,data.email,"",data.message].join("\n"));
      return;
    }
    go.disabled=back.disabled=true;status.textContent="送信中です…";
    try{
      const res=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
      if(res.status===204){form.reset();mode(false);status.textContent="お問い合わせを送信しました。ありがとうございます。";}
      else if(res.status===429) status.textContent="30秒ほどお待ちいただき、再度お試しください。";
      else throw Error();
    }catch{status.textContent="送信を確認できませんでした。入力内容をコピーして、記載のメールアドレスへご連絡ください。";}
    finally{go.disabled=back.disabled=false;}
  };
})();

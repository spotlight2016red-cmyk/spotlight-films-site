(() => {
  const bar = document.querySelector(".flash");
  if (!bar) return;
  const links = [...bar.querySelectorAll(".topic")];
  if (links.length < 2) return;
  const [prev,next,toggle] = bar.querySelectorAll("button");
  const count = bar.querySelector("output");
  let index = 0, paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer, hover = false;
  function schedule() {
    clearTimeout(timer);
    toggle.textContent = paused ? "▶" : "Ⅱ";
    toggle.setAttribute("aria-label",paused ? "自動切替を再開" : "自動切替を停止");
    if (!paused && !hover && !document.hidden && !bar.querySelector(".topic:focus"))
      timer = setTimeout(() => move(1),7000);
  }
  function move(step) {
    links[index].hidden = true;
    index = (index + links.length + step) % links.length;
    links[index].hidden = false;
    count.textContent = [index+1,links.length].map(n=>String(n).padStart(2,"0")).join(" / ");
    schedule();
  }
  prev.onclick = () => move(-1);
  next.onclick = () => move(1);
  toggle.onclick = () => { paused = !paused; schedule(); };
  bar.onpointerenter = e => {hover = e.pointerType === "mouse";schedule();};
  bar.onpointerleave = () => {hover = false;schedule();};
  bar.onfocusin = schedule;
  bar.onfocusout = () => setTimeout(schedule,0);
  document.addEventListener("visibilitychange",schedule);
  schedule();
})();

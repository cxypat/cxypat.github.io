(() => {
  const lock = document.getElementById("lock");
  const count = document.getElementById("lock-count");
  // Midnight, January 1, 2027, Philippine time
  const opensAt = Date.parse("2027-01-01T00:00:00+08:00");
  // Add ?preview=1 to the link to skip the countdown while testing
  const preview = new URLSearchParams(location.search).has("preview");

  const others = [...document.body.children].filter((n) => n !== lock && n.tagName !== "SCRIPT");
  const before = document.body.style.overflow;
  others.forEach((n) => (n.inert = true));
  document.body.style.overflow = "hidden";

  let timer;
  const tick = () => {
    const left = Math.ceil((opensAt - Date.now()) / 1000);
    if (preview || left <= 0) {
      clearInterval(timer);
      others.forEach((n) => (n.inert = false));
      document.body.style.overflow = before;
      lock.remove();
      return;
    }
    const d = Math.floor(left / 86400);
    const hms = [Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60]
      .map((v) => String(v).padStart(2, "0"))
      .join(":");
    count.textContent = (d ? d + (d === 1 ? " day " : " days ") : "") + hms;
  };
  timer = setInterval(tick, 1000);
  tick();
})();

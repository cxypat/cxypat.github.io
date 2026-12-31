(() => {
  const lock = document.getElementById("lock");
  const cfg = window.GIFT_CONFIG.lock;
  const norm = (v) => String(v).trim().toLowerCase();
  // The password is a date (YYYY-MM-DD); common ways of writing it are accepted.
  const [y, m, d] = cfg.password.split("-").map(Number);
  const month = new Date(2000, m - 1).toLocaleString("en-US", { month: "long" }).toLowerCase();
  const accepted = new Set();
  const two = (n) => String(n).padStart(2, "0");
  for (const year of [String(y), String(y).slice(2)]) {
    for (const day of [String(d), two(d)]) {
      for (const mon of [String(m), two(m), month, month.slice(0, 3)]) {
        accepted.add(mon + day + year).add(day + mon + year).add(year + mon + day);
      }
    }
  }
  const clean = (v) =>
    norm(v).replace(/(\d)(st|nd|rd|th)/g, "$1").replace(/\bof\b/g, "").replace(/[^a-z0-9]/g, "");
  const others = [...document.body.children].filter((n) => n !== lock && n.tagName !== "SCRIPT");
  const before = document.body.style.overflow;
  others.forEach((n) => (n.inert = true));
  document.body.style.overflow = "hidden";

  document.getElementById("lock-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const ok =
      norm(document.getElementById("lock-name").value) === norm(cfg.name) &&
      accepted.has(clean(document.getElementById("lock-pass").value));
    if (!ok) {
      document.getElementById("lock-error").textContent = "Hmm, not quite. Try again, love 🌼";
      return;
    }
    others.forEach((n) => (n.inert = false));
    document.body.style.overflow = before;
    lock.remove();
  });
})();

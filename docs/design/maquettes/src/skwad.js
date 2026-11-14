// Comportements de maquette : panneaux de décision, raccourci de recherche.
document.querySelectorAll("[data-open]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-open");
    document.querySelectorAll(".panel").forEach((p) => {
      const open = p.id === id && !p.classList.contains("is-open");
      p.classList.toggle("is-open", open);
      document.querySelectorAll(`[data-open="${p.id}"]`).forEach((b) => b.setAttribute("aria-expanded", String(open)));
      if (open) p.querySelector("select, textarea, button")?.focus();
    });
  });
});
document.querySelectorAll("[data-close]").forEach((btn) =>
  btn.addEventListener("click", () => {
    const p = btn.closest(".panel");
    p.classList.remove("is-open");
    document.querySelector(`[data-open="${p.id}"]`)?.focus();
  })
);
document.querySelectorAll("form.steer").forEach((f) => f.addEventListener("submit", (e) => e.preventDefault()));
const reject = document.getElementById("reject");
reject?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = reject.querySelector(".field--motif");
  const ta = f.querySelector("textarea");
  const empty = ta.value.trim().length < 10;
  f.classList.toggle("has-error", empty);
  f.querySelector(".err").hidden = !empty;
  ta.setAttribute("aria-invalid", String(empty));
  if (empty) ta.focus();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !/input|textarea|select/i.test(document.activeElement.tagName)) {
    e.preventDefault();
    document.querySelector(".search input")?.focus();
  }
});

const tt = document.querySelector(".theme-toggle");
function syncTheme() {
  const dark = document.documentElement.getAttribute("data-theme") === "dark";
  tt?.setAttribute("aria-pressed", String(dark));
  const s = tt?.querySelector("span"); if (s) s.textContent = dark ? "Thème clair" : "Thème sombre";
}
tt?.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem("skwad-theme", next); } catch (e) {}
  syncTheme();
});
syncTheme();

const cs = document.getElementById("confirm-stop");
cs?.addEventListener("input", () => {
  document.querySelector("#stop-all button[type=submit]").disabled = cs.value.trim() !== "skwad-prod";
});
document.getElementById("stop-all")?.addEventListener("submit", (e) => e.preventDefault());

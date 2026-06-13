// Collapsibles (footer sections + mobile nav). Toggling preserved as-is.
const collapsibles = document.querySelectorAll(".collapsible");
collapsibles.forEach((item) =>
  item.addEventListener("click", function () {
    this.classList.toggle("collapsible--expanded");
    // Keep the hamburger button's aria-expanded in sync for screen readers.
    const toggler = this.querySelector(".nav__toggler");
    if (toggler) {
      toggler.setAttribute(
        "aria-expanded",
        this.classList.contains("collapsible--expanded") ? "true" : "false"
      );
    }
  })
);

// Vanilla scroll-reveal (dependency-free replacement for AOS).
// Elements marked [data-reveal] fade/slide in once when they enter the viewport.
(function initReveal() {
  const revealables = document.querySelectorAll("[data-reveal]");
  if (!revealables.length) return;

  const prefersReduced =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealables.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  revealables.forEach((el) => observer.observe(el));
})();


// // مثال بيانات عقد — بدّلها من API أو JSON تبعك
// const AQM_NODES = [
//   { id: "JOR-AMM-001", name: "Amman • Downtown", lat: 31.9539, lon: 35.9106 },
//   { id: "JOR-ZRQ-002", name: "Zarqa • East",    lat: 32.0727, lon: 36.0870 },
//   { id: "JOR-IRB-003", name: "Irbid • Uni",     lat: 32.5556, lon: 35.8497 }
// ];

// function openGoogleMapsForNodes(nodes) {
//   if (!nodes || nodes.length === 0) {
//     window.open("https://www.google.com/maps", "_blank", "noopener");
//     return;
//   }

//   // عقدة واحدة: افتح Search مباشر على الإحداثيات
//   if (nodes.length === 1) {
//     const n = nodes[0];
//     const url = `https://www.google.com/maps/search/?api=1&query=${n.lat},${n.lon}`;
//     window.open(url, "_blank", "noopener");
//     return;
//   }

//   // أكثر من عقدة: نستخدم Directions مع waypoints (حد أقصى ~9 إجمالي: origin + destination + 7 waypoints)
//   const limited = nodes.slice(0, 9); // قص لو أكتر من 9
//   const origin = limited[0];
//   const destination = limited[limited.length - 1];
//   const waypoints = limited.slice(1, -1)
//     .map(n => `${n.lat},${n.lon}`)
//     .join("|");

//   const base = "https://www.google.com/maps/dir/?api=1";
//   const params = new URLSearchParams({
//     origin: `${origin.lat},${origin.lon}`,
//     destination: `${destination.lat},${destination.lon}`,
//     travelmode: "driving",
//     waypoints
//   });
//   const url = `${base}&${params.toString()}`;

//   window.open(url, "_blank", "noopener");
// }

// // اربط زر الـ Live Map
// const link = document.getElementById("aqm-link-map");
// if (link) {
//   link.addEventListener("click", (e) => {
//     e.preventDefault();
//     // TODO: بدّل AQM_NODES ببيانات فعلية (fetch من /api/nodes مثلا)
//     openGoogleMapsForNodes(AQM_NODES);
//   });
// }

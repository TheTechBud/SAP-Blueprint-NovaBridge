/* SAP Blueprint Viewer — main.js */

/* ── Animated KPI counters ───────────────────────────────── */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target || 0);
  const decimals = (el.dataset.decimals || 0) | 0;
  const duration = 900;
  const start = performance.now();
  (function frame(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = (target * ease).toFixed(decimals);
    if (progress < 1) requestAnimationFrame(frame);
  })(start);
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-target]").forEach(animateCounter);
});

/* ── SPRO filter tabs ────────────────────────────────────── */
function filterSpro(module) {
  document.querySelectorAll(".spro-card").forEach(card => {
    if (module === "ALL" || card.dataset.module === module) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
  document.querySelectorAll(".mod-tab").forEach(t => t.classList.remove(
    "active-fi", "active-mm", "active-sd", "active-all"));
  const active = document.querySelector(`[data-filter="${module}"]`);
  if (active) {
    const cls = module === "ALL" ? "active-all"
              : module === "FI"  ? "active-fi"
              : module === "MM"  ? "active-mm" : "active-sd";
    active.classList.add(cls);
  }
}

/* ── Chart helpers ───────────────────────────────────────── */
const CHART_DEFAULTS = {
  font: { family: "'Segoe UI', Arial, sans-serif", size: 12 },
  color: "#546E7A",
};
Chart.defaults.font.family = CHART_DEFAULTS.font.family;
Chart.defaults.color = CHART_DEFAULTS.color;

function buildRevenueChart(canvasId, data) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  return new Chart(ctx, {
    type: "bar",
    data: {
      labels: data.labels,
      datasets: [
        { label: "IT Services (INR Cr)", data: data.IT_Services,
          backgroundColor: "#1565C0CC", borderColor: "#1565C0", borderWidth: 1.5,
          borderRadius: 4 },
        { label: "Software Products (INR Cr)", data: data.Software_Products,
          backgroundColor: "#F9A825CC", borderColor: "#F9A825", borderWidth: 1.5,
          borderRadius: 4 },
        { label: "Monthly Target", data: data.target,
          type: "line", borderColor: "#C62828", borderWidth: 2,
          pointRadius: 3, fill: false, tension: 0.3,
          borderDash: [5, 4] },
      ],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: "top" } },
      scales: {
        x: { stacked: true, grid: { display: false } },
        y: { stacked: true, grid: { color: "#EEF4FB" },
             title: { display: true, text: "INR Crore" } },
      },
    },
  });
}

function buildDoughnut(canvasId, labels, values, colors) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  return new Chart(ctx, {
    type: "doughnut",
    data: {
      labels,
      datasets: [{ data: values, backgroundColor: colors,
                   borderWidth: 2, borderColor: "#fff" }],
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: "right" } },
      cutout: "62%",
    },
  });
}

function buildLineChart(canvasId, labels, datasets) {
  const ctx = document.getElementById(canvasId);
  if (!ctx) return;
  return new Chart(ctx, {
    type: "line",
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: "top" } },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: "#EEF4FB" } },
      },
      tension: 0.35,
    },
  });
}

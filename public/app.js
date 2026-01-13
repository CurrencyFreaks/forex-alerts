async function loadForex() {
  const res = await fetch("/api/forex");
  const data = await res.json();

  document.getElementById("pair").innerText = data.pair;
  document.getElementById("today").innerText =
    data.today?.toFixed(4) ?? "—";
  document.getElementById("yesterday").innerText =
    data.yesterday?.toFixed(4) ?? "—";

  if (data.changePercent) {
    const moveText =
      `${data.direction} ${data.changePercent}%`;
    const el = document.getElementById("movement");

    el.innerText = moveText;
    el.className = data.direction === "UP" ? "up" : "down";

    document.getElementById("alert").innerText =
      data.alert
        ? "🟢 Alert Triggered (±0.5%)"
        : "⚪ No Alert Today";
  }

  document.getElementById("time").innerText =
    "Last checked: " + data.lastUpdated;
}

loadForex();

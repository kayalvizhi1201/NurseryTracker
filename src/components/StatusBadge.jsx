function StatusBadge({ status }) {
  const normalized = String(status || "Healthy").toLowerCase();
  const appearance = {
    healthy: "healthy",
    "needs care": "warning",
    diseased: "danger",
    sapling: "neutral",
    "semi-mature": "info",
    "ready for sale": "success",
    flowering: "success",
  };

  const tone = appearance[normalized] || "neutral";

  return <span className={`status-badge ${tone}`}>{status}</span>;
}

export default StatusBadge;

 const formatDateTime = (dateString) => {
  if (!dateString) return "N/A";

  const formatted = new Date(dateString).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  return formatted;
};

export default formatDateTime
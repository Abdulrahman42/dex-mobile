export const formatDate = (dateString: string) => {
  const date = new Date(dateString);

  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long", // Senin, Selasa, ...
    day: "numeric", // 1, 2, 3 ...
    month: "long", // Januari, Februari, ...
    year: "numeric", // 2025
    timeZone: "Asia/Jakarta", // biar gak geser ke UTC
  }).format(date);
};

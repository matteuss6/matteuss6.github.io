export function getCountdownTime(targetValue, now) {
  if (!targetValue) {
    return "";
  }

  const targetTime = new Date(targetValue);

  if (Number.isNaN(targetTime.getTime())) {
    return "";
  }

  const difference = targetTime.getTime() - now.getTime();
  const totalSeconds = Math.floor(Math.abs(difference) / 1000);

  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");

  return `${hours}:${minutes}:${seconds}`;
}

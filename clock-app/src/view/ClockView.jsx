export default function ClockView({
  now,
  targetValue,
  countdownTime,
  onTargetChange
}) {
  let hours = now.getHours();

  if (hours === 0) {
    hours = 12;
  } else if (hours > 12) {
    hours -= 12;
  }

  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  const period = now.getHours() >= 12 ? "PM" : "AM";

  const currentDate = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  });

  return (
    <main className="clock">
      <h1 className="time-display">
        {hours}:{minutes}:{seconds}
        <span className="period">{period}</span>
      </h1>

      <p className="date">{currentDate}</p>

      {countdownTime && (
        <section className="countdown">
          <p className="countdown-time">{countdownTime}</p>
        </section>
      )}

      <section className="timer">
        <input
          id="target-time"
          type="datetime-local"
          aria-label="Target date and time"
          value={targetValue}
          onChange={(event) => onTargetChange(event.target.value)}
        />
      </section>
    </main>
  );
}

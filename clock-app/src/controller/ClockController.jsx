import { useEffect, useState } from "react";
import { getCountdownTime } from "../model/clockModel.js";
import ClockView from "../view/ClockView.jsx";

export default function ClockController() {
  const [now, setNow] = useState(new Date());
  const [targetValue, setTargetValue] = useState("");

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const countdownTime = getCountdownTime(targetValue, now);

  return (
    <ClockView
      now={now}
      targetValue={targetValue}
      countdownTime={countdownTime}
      onTargetChange={setTargetValue}
    />
  );
}

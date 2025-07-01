import { useState, useEffect } from "react";

const CountdownTimer = ({ initialSeconds, onTimeout, onResend }) => {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isCounting, setIsCounting] = useState(true);

  useEffect(() => {
    if (!isCounting || seconds <= 0) {
      setIsCounting(false);
      if (seconds <= 0) onTimeout();
      return;
    }

    const intervalId = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [seconds, isCounting, onTimeout]);

  const handleResendClick = () => {
    setIsCounting(true);
    setSeconds(initialSeconds);
    onResend();
  };

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return (
    <div className="mt-6 text-center text-sm text-slate-500">
      {isCounting && seconds > 0 ? (
        <span>
          Kirim ulang kode dalam {minutes}:
          {remainingSeconds < 10 ? `0${remainingSeconds}` : remainingSeconds}
        </span>
      ) : (
        <span>
          Tidak menerima kode?{" "}
          <button
            type="button"
            onClick={handleResendClick}
            className="font-semibold text-teal-600 hover:underline disabled:text-slate-400 disabled:no-underline"
          >
            Kirim Ulang
          </button>
        </span>
      )}
    </div>
  );
};

export default CountdownTimer;

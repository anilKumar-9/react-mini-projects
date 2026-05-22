import { useEffect, useRef, useState } from "react";

function Stopwatch() {
  /*
    -----------------------------
    STATE
    -----------------------------

    State stores values that affect UI.

    When state changes:
    React re-renders component.

    isRunning:
    Stores whether stopwatch is running.

    elapsedTime:
    Stores total elapsed time in milliseconds.
  */

  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);

  /*
    -----------------------------
    REFS
    -----------------------------

    Refs store values WITHOUT re-rendering.

    startTimeRef:
    Stores timestamp when stopwatch starts.

    intervalRef:
    Stores interval ID returned by setInterval().
  */

  const startTimeRef = useRef(0);
  const intervalRef = useRef(null);

  /*
    -----------------------------
    useEffect
    -----------------------------

    Runs whenever isRunning changes.

    If isRunning becomes true:
    - start interval
    - update elapsed time every 10ms

    Cleanup function:
    - stops interval
    - prevents multiple intervals
    - prevents memory leaks
  */

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        /*
          Date.now()
          gives current timestamp.

          Example:

          Current Time = 5000
          Start Time = 1000

          5000 - 1000 = 4000ms
        */

        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10);
    }

    /*
      Cleanup function runs:
      - before next useEffect
      - when component unmounts
    */

    return () => {
      clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  /*
    -----------------------------
    START FUNCTION
    -----------------------------

    Runs when Start button clicked.

    Prevents multiple intervals.

    Resume Logic:

    Suppose:
    elapsedTime = 5000

    Current time = 10000

    10000 - 5000 = 5000

    Stopwatch resumes from old time
    instead of restarting.
  */

  function start() {
    if (!isRunning) {
      startTimeRef.current = Date.now() - elapsedTime;

      setIsRunning(true);
    }
  }

  /*
    -----------------------------
    STOP FUNCTION
    -----------------------------

    Changes running state to false.

    This causes:
    - re-render
    - cleanup function
    - interval stops
  */

  function stop() {
    setIsRunning(false);
  }

  /*
    -----------------------------
    RESET FUNCTION
    -----------------------------

    Stops interval.

    Resets:
    - elapsed time
    - running state
  */

  function reset() {
    clearInterval(intervalRef.current);

    setElapsedTime(0);
    setIsRunning(false);
  }

  /*
    -----------------------------
    formatTime()
    -----------------------------

    Converts milliseconds into:

    HH:MM:SS:MS

    Example:

    7265123ms

    becomes:

    02:01:05:12
  */

  function formatTime() {
    /*
      HOURS

      1000ms = 1 second
      60 sec = 1 minute
      60 min = 1 hour
    */

    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));

    /*
      MINUTES

      % 60 gets remaining minutes.
    */

    let minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);

    /*
      SECONDS

      % 60 gets remaining seconds.
    */

    let seconds = Math.floor((elapsedTime / 1000) % 60);

    /*
      MILLISECONDS

      elapsedTime % 1000
      gets remaining milliseconds.

      /10 converts:
      234 -> 23
    */

    let milliseconds = Math.floor((elapsedTime % 1000) / 10);

    /*
      padStart()

      Converts:
      1 -> 01
      5 -> 05
    */

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    milliseconds = String(milliseconds).padStart(2, "0");

    /*
      Final formatted time.
    */

    return `${hours}:${minutes}:${seconds}:${milliseconds}`;
  }

  /*
    -----------------------------
    COMPONENT FLOW
    -----------------------------

    1. Component renders first time
    2. Initial state created
    3. User clicks Start
    4. start() runs
    5. isRunning becomes true
    6. React re-renders component
    7. useEffect runs
    8. setInterval starts
    9. elapsedTime updates every 10ms
    10. State updates trigger re-render
    11. formatTime() runs again
    12. UI updates with latest time
  */

  return (
    <section className="w-[400px] rounded-2xl bg-zinc-900 p-8 shadow-xl border border-zinc-800">
      {/* Heading */}

      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white">Stopwatch</h1>

        <p className="text-zinc-400 mt-2">Simple React Timer</p>
      </div>

      {/* Timer Display */}

      <div className="bg-black rounded-xl py-6 text-center border border-zinc-700">
        <span className="text-5xl font-mono font-bold text-cyan-400">
          {formatTime()}
        </span>
      </div>

      {/* Buttons */}

      <div className="flex gap-4 mt-8">
        <button
          onClick={start}
          className="flex-1 bg-green-500 hover:bg-green-600 transition rounded-xl py-3 text-white font-semibold"
        >
          Start
        </button>

        <button
          onClick={stop}
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 transition rounded-xl py-3 text-white font-semibold"
        >
          Stop
        </button>

        <button
          onClick={reset}
          className="flex-1 bg-red-500 hover:bg-red-600 transition rounded-xl py-3 text-white font-semibold"
        >
          Reset
        </button>
      </div>
    </section>
  );
}

export default Stopwatch;

import "./App.css";
import { useState, useEffect } from "react";

export default function App() {
  const [counter, setCounter] = useState(0);
  const [step, setStep] = useState(1);
  const [isPersistent, setIsPersistent] = useState(false);

  useEffect(() => {
    const storedPersistent = localStorage.getItem("isStore");
    // console.log("storedPersistent ", storedPersistent, typeof storedPersistent);

    const initialValue =
      storedPersistent == "true" ? localStorage.getItem("counterValue") : 0;
    setCounter(Number(initialValue || "0"));

    console.log("setting initial ", storedPersistent, initialValue);

    if (storedPersistent) {
      setIsPersistent(storedPersistent == "true" || false);
    }
  }, []);

  const handleChangeCounter = (type) => {
    console.log("type ==> ", type);
    switch (type) {
      case "INCREMENT":
        // setCounter((prev) => prev + Number(step));
        // saveCounterInStorage(counter + Number(step));
        setCounter((prev) => {
          const newValue = prev + Number(step);
          saveCounterInStorage(newValue);
          return newValue;
        });
        break;
      case "DECREMENT":
        // if (counter - Number(step) < 0) return;
        // setCounter((prev) => prev - Number(step));
        // saveCounterInStorage(counter - Number(step));
        setCounter((prev) => {
          const newValue = prev - Number(step);
          saveCounterInStorage(newValue);
          return newValue;
        });

        break;
      case "RESET":
        setCounter(0);
        saveCounterInStorage(0);
        break;

      default:
        console.log("type ", type);
        break;
    }
  };

  const saveCounterInStorage = (value) => {
    console.log("setting trhe storage value ==> ", value);
    localStorage.setItem("counterValue", value);
  };

  const handleChangeStep = (e) => {
    console.log("changing step ", e.target.value);
    setStep(e.target.value);
  };
  const handleChangeCheckBox = (e) => {
    console.log("changing step ", e.target.checked, counter);
    localStorage.setItem("isStore", e.target.checked);
    setIsPersistent(e.target.checked);
  };

  return (
    <div className="main-container">
      <div className="title">
        <h1>Counter Application</h1>
      </div>
      <div>
        <h1>{counter}</h1>
      </div>
      <div className="btns-conatiner">
        <button
          type="button"
          className="btn"
          onClick={() => handleChangeCounter("INCREMENT")}
        >
          Increment
        </button>
        <button
          type="button"
          className="btn"
          disabled={counter <= 0}
          onClick={() => handleChangeCounter("DECREMENT")}
        >
          Decrement
        </button>
        <button
          type="button"
          className="btn"
          onClick={() => handleChangeCounter("RESET")}
        >
          Reset
        </button>
      </div>
      <div className="step-container">
        <h3>Step</h3>
        <input
          type="number"
          name="step"
          className="step-input"
          id=""
          onChange={handleChangeStep}
        />
      </div>
      <div className="persistent-container">
        <input
          type="checkbox"
          name=""
          id=""
          checked={isPersistent}
          onChange={handleChangeCheckBox}
        />
        <h5>Persistent Storage</h5>
      </div>
    </div>
  );
}

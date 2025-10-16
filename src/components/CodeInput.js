import { useState, useRef } from "react";

export default function CodeInput({ onComplete, isValid }) {
  const length = 6;
  const [values, setValues] = useState(Array(length).fill(""));
  const inputsRef = useRef([]);

  const changeVal = (index, value) => {
    const newValues = [...values];
    newValues[index] = value;
    setValues(newValues);

    if (value && index < length - 1) {
      inputsRef.current[index + 1].focus();
    }

    if (newValues.every((v) => v !== "")) {
      onComplete?.(newValues.join(""));
    }
  };

  const keyDown = (index, e) => {
    if (e.key === "Backspace") {
      if (!values[index] && index > 0) {
        inputsRef.current[index - 1].focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputsRef.current[index - 1].focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").slice(0, length);
    if (!paste) return;
    const newValues = paste.split("");
    for (let i = 0; i < length; i++) {
      newValues[i] = newValues[i] || "";
    }
    setValues(newValues);
    if (newValues.every((v) => v !== "")) {
      onComplete?.(newValues.join(""));
    }
    inputsRef.current[Math.min(paste.length, length) - 1]?.focus();
  };

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        justifyContent: "space-between",
        position: "relative",
      }}
    >
      {values.map((val, i) => (
        <input
          key={i}
          ref={(el) => (inputsRef.current[i] = el)}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          value={val}
          onChange={(e) => changeVal(i, e.target.value)}
          onKeyDown={(e) => keyDown(i, e)}
          onPaste={handlePaste}
          style={{
            width: "52px",
            height: "60px",
            textAlign: "center",
            fontSize: "28px",
            borderRadius: "8px",
            border: "1px solid #D9D9D9",
            outline: "none",
          }}
        />
      ))}
      {isValid ? (
        <p
          style={{
            position: "absolute",
            bottom: "-30px",
            fontSize: "12px",
            color: "red",
          }}
        >
          Invalid code
        </p>
      ) : null}
    </div>
  );
}

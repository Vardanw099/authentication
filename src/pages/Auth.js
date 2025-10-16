import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import CodeInput from "../components/CodeInput";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const isAuth = localStorage.getItem("token");
  const navigate = useNavigate();
  const [continueButton, setContinueButton] = useState(false);
  const [getNewButton, setGetNewButton] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const password = "131311";

  useEffect(() => {
    return () => {
      setTimeout(() => {
        setGetNewButton((prev) => !prev);
      }, 5000);
    };
  }, []);

  function goSign() {
    setTimeout(() => {
      navigate("/");
    }, 5000);
  }

  function onComplete(values) {
    setGetNewButton(false);
    setContinueButton(true);
    setLoading((prev) => !prev);
    setTimeout(() => {
      if (values === password) {
        setLoading((prev) => !prev);
        setIsValid(false);
      } else {
        setLoading((prev) => !prev);
        setIsValid(true);
      }
    }, 2000);
  }

  function goBack() {
    localStorage.removeItem("token");
    navigate("/");
  }

  return (
    <div className="bodyPart">
      <div
        className={`authBlock ${
          getNewButton || continueButton ? "buttonsVisible" : null
        }`}
      >
        <div
          className="loading"
          style={loading ? { display: "flex" } : { display: "none" }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
            <circle
              fill="#1677FF"
              stroke="#1677FF"
              strokeWidth="15"
              r="15"
              cx="40"
              cy="65"
            >
              <animate
                attributeName="cy"
                calcMode="spline"
                dur="2"
                values="65;135;65;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.4"
              ></animate>
            </circle>
            <circle
              fill="#1677FF"
              stroke="#1677FF"
              strokeWidth="15"
              r="15"
              cx="100"
              cy="65"
            >
              <animate
                attributeName="cy"
                calcMode="spline"
                dur="2"
                values="65;135;65;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="-.2"
              ></animate>
            </circle>
            <circle
              fill="#1677FF"
              stroke="#1677FF"
              strokeWidth="15"
              r="15"
              cx="160"
              cy="65"
            >
              <animate
                attributeName="cy"
                calcMode="spline"
                dur="2"
                values="65;135;65;"
                keySplines=".5 0 .5 1;.5 0 .5 1"
                repeatCount="indefinite"
                begin="0"
              ></animate>
            </circle>
          </svg>
        </div>
        <div className="backButton" onClick={goBack}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.3274 6.33203H3.04241L9.19826 0.988281C9.2967 0.902148 9.23694 0.742188 9.10686 0.742188H7.55119C7.48264 0.742188 7.4176 0.766797 7.36662 0.810742L0.723851 6.57461C0.663011 6.62735 0.614218 6.69255 0.580777 6.76579C0.547336 6.83903 0.530029 6.91861 0.530029 6.99912C0.530029 7.07964 0.547336 7.15921 0.580777 7.23245C0.614218 7.3057 0.663011 7.37089 0.723851 7.42363L7.4053 13.2227C7.43166 13.2455 7.4633 13.2578 7.4967 13.2578H9.1051C9.23518 13.2578 9.29494 13.0961 9.19651 13.0117L3.04241 7.66797H13.3274C13.4047 7.66797 13.468 7.60469 13.468 7.52734V6.47266C13.468 6.39531 13.4047 6.33203 13.3274 6.33203Z"
              fill="black"
              fill-opacity="0.88"
            />
          </svg>
        </div>
        <div className="back" style={{ display: "none" }}></div>
        {isAuth ? (
          <>
            <div className="authInfo">
              <Header />
              <h1 style={{ textAlign: "center " }}>
                Two-Factor Authentication
              </h1>
              <p style={{ fontSize: "20px", textAlign: "center" }}>
                Enter the 6-digit code from the Google Authenticator app
              </p>
            </div>
            <CodeInput onComplete={onComplete} isValid={isValid} />
            <div className="authButtons">
              {continueButton ? (
                <button disabled={isValid || loading}>Continue</button>
              ) : null}
              {getNewButton ? <button>Get new</button> : null}
            </div>
          </>
        ) : (
          <>
            <h1 style={{ textAlign: "center" }}>
              You're going to sign in page please sign in
            </h1>
            {goSign()}
          </>
        )}
      </div>
    </div>
  );
}

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.scss";
import { MainApp } from "./apps/MainApp";
import reportWebVitals from "./reportWebVitals";
import { StoreContext } from "src/store/StoreContext";
import { rootStore } from "src/store/stores";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement,
);
root.render(
  <React.StrictMode>
    <StoreContext.Provider value={rootStore}>
      <MainApp />
    </StoreContext.Provider>
  </React.StrictMode>,
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();

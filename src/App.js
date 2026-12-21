import React from "react";
import Weather from "./components/Weather";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Weather App</h1>
      <p>Check the weather in your city</p>

      <Weather />

      <footer>Weather App | Made with React</footer>
    </div>
  );
}

export default App;
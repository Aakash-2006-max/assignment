import React from "react";
import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header>
        <h1>My Portfolio</h1>
        <p>Hi, I’m Aakash 👋 Here are some of my hobbies & skills</p>
      </header>

      <div className="card-container">
        <Card
          title="Web Development"
          description="I love building responsive websites using React and Node.js."
          image="https://via.placeholder.com/200x150"
        />
        <Card
          title="Photography"
          description="Capturing moments and editing photos is my passion."
          image="https://via.placeholder.com/200x150"
        />
        <Card
          title="Gaming"
          description="I enjoy strategy and open-world games in my free time."
          image="https://via.placeholder.com/200x150"
        />
        <Card
          title="Traveling"
          description="Exploring new cultures and places inspires me."
          image="https://via.placeholder.com/200x150"
        />
      </div>
    </div>
  );
}

export default App;

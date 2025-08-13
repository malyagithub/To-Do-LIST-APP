import "./App.css";
import Home from "./components/Home";
import BackgroundAnimation from "./components/BackgroundAnimation";

function App() {
  return (
    <div className="app-container">
      {/* Animated background stays fixed */}
      <div className="background-wrapper">
        <BackgroundAnimation />
      </div>

      {/* Foreground To-Do List */}
      <div className="content">
       
        <Home />
      </div>
    </div>
  );
}

export default App;

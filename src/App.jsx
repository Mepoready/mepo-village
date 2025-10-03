import { Link } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <div className="App">
      <h1>🏡 MEPO MIXVI VILL'AGES</h1>

      <div className="village">
        <div className="hut">
          <div className="roof"></div>
          <div className="circle">
            <Link to="/tastestory">TasteStory</Link>
          </div>
        </div>

        <div className="hut">
          <div className="roof"></div>
          <div className="circle">
            <Link to="/tablestory">TableStory</Link>
          </div>
        </div>

        <div className="hut">
          <div className="roof"></div>
          <div className="circle">
            <Link to="/osoleil">O'Soleil</Link>
          </div>
        </div>

        <div className="hut">
          <div className="roof"></div>
          <div className="circle">
            <Link to="/giftstory">GiftStory</Link>
          </div>
        </div>

        <div className="hut">
          <div className="roof"></div>
          <div className="circle">
            <Link to="/roomstory">RoomStory</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

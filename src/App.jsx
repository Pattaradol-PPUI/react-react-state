import "./App.css";
import { useState } from "react";



function App() {
const [text,isText] = useState("Greeting Message")
  return (
    <div className="App">
      <div className="greeting-container">{text}</div>
      <div className="buttons">
        <button onClick={()=> isText("สวัสดี!")}>สวัสดี!</button>
        <button  onClick={()=> isText("Hi!")}   >Hi!</button>
        <button   onClick={()=> isText("你好!")}>你好!</button>
      </div>
    </div>
  );
}

export default App;

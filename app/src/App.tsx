import { useState } from "react";
import Alert from "./components/Alert";
import ListButton from "./components/ListButton";
import ListGroup from "./components/ListGroup";

function App() {
  let letters = ["s", "l"];
  const [click, setClick] = useState(0);
  let alert = ["", "Hello", "Goodbye"];

  return (
    <div>
      <ListGroup items={letters} heading="Letters"></ListGroup>
      <Alert onClose={() => setClick(0)}>{alert[click]}</Alert>
      <ListButton click={click} setClick={setClick} />
    </div>
  );
}

export default App;

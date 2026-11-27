
import { useState } from "react";
import "./App.css";
import Modal from "./Components/Modal";

function App() {
 
  const [showModal, setShowModal] = useState(false);

  const handleShow = () => {
    setShowModal(true);
  }

  const handleClose = () => {
    setShowModal(false);
  }
 
  return (
    <>
    <h4> Advance modal</h4>
   
   {showModal ?  <Modal closeModal= {handleClose}/> : <button onClick={handleShow}>Show Modal</button> }
    </>
  );
}

export default App;

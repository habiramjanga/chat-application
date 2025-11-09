import React from "react";
import Navigate from "./Components/Navigate";
import Register from "./Components/Register";
import Login from "./Components/Login";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ChatArea from "./Components/ChatArea";
import Sidebar from "./Components/Sidebar";
import './App.css'

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/chat" element={<div className="chat-container"><Sidebar /> <ChatArea /></div>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

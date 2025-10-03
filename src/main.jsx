import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import TasteStory from "./pages/TasteStory";
import TableStory from "./pages/TableStory";
import OSoleil from "./pages/OSoleil";
import GiftStory from "./pages/GiftStory";
import RoomStory from "./pages/RoomStory";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/tastestory" element={<TasteStory />} />
        <Route path="/tablestory" element={<TableStory />} />
        <Route path="/osoleil" element={<OSoleil />} />
        <Route path="/giftstory" element={<GiftStory />} />
        <Route path="/roomstory" element={<RoomStory />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);


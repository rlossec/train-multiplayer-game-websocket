// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";

import { Route, Routes } from "react-router-dom";
import "./App.css";

import { HomePage } from "./pages/HomePage";
import { CreatePage } from "./pages/CreatePage";
import { JoinPage } from "./pages/JoinPage";
import { LobbyPage } from "./pages/LobbyPage";
import { Layout } from "./layout/Layout";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/join" element={<JoinPage />} />
        <Route path="/join/:lobbyCode" element={<JoinPage />} />
        <Route path="/lobby/:lobbyCode" element={<LobbyPage />} />
      </Routes>
    </Layout>
  );
}

export default App;

import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import "./styles/global.css";

export default function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

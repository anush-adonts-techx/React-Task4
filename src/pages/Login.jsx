import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    const userId = Date.now().toString();
    localStorage.setItem("userId", userId);
    navigate(`/user/${userId}`);
  };

  return (
    <section className="login">
      <h1>Login</h1>
      <button onClick={handleLogin}>Login</button>
    </section>
  );
}

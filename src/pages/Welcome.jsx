import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Welcome() {

  const navigate = useNavigate();

  return (

    <div className="container">

      <h1>Welcome to PopX</h1>
      
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      <Button onClick={() => navigate("/register")}>
        Create Account
      </Button>

      <button
        className="secondary-btn"
        onClick={() => navigate("/login")}
      >
        Already Registered? Login
      </button>

    </div>

  );

}
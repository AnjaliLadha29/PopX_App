import { useState } from "react";
import { useNavigate } from "react-router";
import InputField from "../components/InputField";
import Button from "../components/Button";

export default function Login() {

  const navigate = useNavigate();
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const handleLogin = () => {

    if(!email || !password){
      alert("Email and Password are required");
      return;
    }

    navigate("/account");

  };

  return (

    <div className="container">

      <h2>Signin to your PopX account</h2>

      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit,</p>

      <InputField
        label="Email Address"
        placeholder="Enter email address"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <InputField
        label="Password"
        type="password"
        placeholder="Enter password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)}
      />

      <Button className="login-btn" onClick={handleLogin}>
        Login
      </Button>

    </div>

  );

}
import { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, useNavigate } from "react-router-dom";

function VerifyEmail() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verifying email...");

  useEffect(() => {
    const token = params.get("token");
    const API = import.meta.env.VITE_API_URL;

    if (!token) {
      setMessage("Invalid verification link");
      return;
    }

    axios
      .get(`${API}/api/auth/verify?token=${token}`)
      .then(() => {
        setMessage("✅ Email verified successfully!");
        setTimeout(() => {
          navigate("/welcome");
        }, 2000);
      })
      .catch(() => {
        setMessage("❌ Verification link expired or invalid");
      });
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>{message}</h2>
      <p>You will be redirected shortly...</p>
    </div>
  );
}

export default VerifyEmail;

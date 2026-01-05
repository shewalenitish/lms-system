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

    axios
      .get(`${API}/api/auth/verify?token=${token}`)
      .then(() => {
        setMessage("✅ Email verified successfully");
        setTimeout(() => navigate("/login"), 2000);
      })
      .catch(() => {
        setMessage("❌ Invalid or expired verification link");
      });
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>{message}</h2>
    </div>
  );
}

export default VerifyEmail;

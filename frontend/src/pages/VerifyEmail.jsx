import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function VerifyEmail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState("Verifying your email...");

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setMessage("Invalid verification link");
      return;
    }

    api
      .get(`/auth/verify?token=${token}`)
      .then(() => {
        setMessage("Email verified successfully! Redirecting...");
        setTimeout(() => {
          navigate("/welcome");
        }, 1500);
      })
      .catch((err) => {
        setMessage(
          err.response?.data?.message || "Verification failed or link expired"
        );
      });
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h2>{message}</h2>
    </div>
  );
}

export default VerifyEmail;

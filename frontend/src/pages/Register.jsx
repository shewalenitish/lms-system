import { useState } from "react";
import axios from "axios";

function Register() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

//   import axios from "axios";

const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
  

    if (!form.fullName || !form.email || !form.password || !form.confirmPassword) {
      return setError("All fields are required");
    }
  
    if (!form.email.includes("@")) {
      return setError("Please enter a valid email address");
    }
  
    if (form.password.length < 5) {
      return setError("Password must be at least 5 characters long");
    }
  
    if (form.password !== form.confirmPassword) {
      return setError("Passwords do not match");
    }
  
    try {
        setLoading(true);
      
        const API = import.meta.env.VITE_API_URL;
        console.log("API:", API);
      
        const res = await axios.post(
          `${API}/api/auth/register`,
          {
            fullName: form.fullName,
            email: form.email,
            password: form.password
          }
        );
      
        setSuccess(
          res.data.message || "Registration successful. Please verify your email."
        );
      
        setForm({
          fullName: "",
          email: "",
          password: "",
          confirmPassword: ""
        });
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Registration failed");
      } finally {
        setLoading(false);
      }      
  };
  
  

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      fontFamily:
        "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif",
      padding: "20px"
    },
    card: {
      background: "white",
      borderRadius: "16px",
      boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
      padding: "40px",
      width: "100%",
      maxWidth: "420px"
    },
    title: {
      fontSize: "28px",
      fontWeight: "700",
      color: "#333",
      marginBottom: "8px",
      textAlign: "center"
    },
    subtitle: {
      fontSize: "14px",
      color: "#666",
      marginBottom: "30px",
      textAlign: "center"
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "20px"
    },
    inputGroup: {
      display: "flex",
      flexDirection: "column",
      gap: "6px"
    },
    label: {
      fontSize: "14px",
      fontWeight: "500",
      color: "#333",
      marginLeft: "4px"
    },
    input: {
      padding: "12px 16px",
      fontSize: "15px",
      border: "2px solid #e1e8ed",
      borderRadius: "8px",
      outline: "none",
      transition: "all 0.3s ease",
      fontFamily: "inherit"
    },
    button: {
      padding: "14px",
      fontSize: "16px",
      fontWeight: "600",
      color: "white",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      transition: "all 0.3s ease",
      marginTop: "10px",
      boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
      opacity: loading ? 0.7 : 1
    },
    alert: {
      padding: "12px 16px",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: "500",
      marginBottom: "20px",
      textAlign: "center"
    },
    errorAlert: {
      background: "#fee",
      color: "#c33",
      border: "1px solid #fcc"
    },
    successAlert: {
      background: "#efe",
      color: "#3c3",
      border: "1px solid #cfc"
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Student Registration</h2>
        <p style={styles.subtitle}>Create your account to get started</p>

        {error && (
          <div style={{ ...styles.alert, ...styles.errorAlert }}>{error}</div>
        )}
        {success && (
          <div style={{ ...styles.alert, ...styles.successAlert }}>{success}</div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              name="fullName"
              placeholder="Enter your full name"
              value={form.fullName}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={form.password}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={form.confirmPassword}
              onChange={handleChange}
              style={styles.input}
            />
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;

import { useState } from "react";
import COLORS from "../constants/colors";
import Input from "../components/ui/Input";
import Btn from "../components/ui/Btn";

export default function RegisterPage({ setPage, showToast }) {
  const [form, setForm] = useState({ name: "", email: "", voterId: "", password: "" });
  const upd = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.voterId || !form.password) {
      showToast("Please fill all fields", "error");
      return;
    }
    showToast("Registration successful! Please login.", "success");
    setTimeout(() => setPage("login"), 1500);
  };

  return (
    <div style={{
      minHeight: "100vh", background: COLORS.navy,
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "80px 24px 40px",
    }}>
      <div style={{ width: "100%", maxWidth: 480 }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📝</div>
          <h2 style={{ fontFamily: "'Rajdhani', sans-serif", fontSize: 36, fontWeight: 800, color: COLORS.white, margin: 0 }}>
            Create Account
          </h2>
          <p style={{ color: COLORS.gray, fontSize: 14, marginTop: 6 }}>Register to participate in secure elections</p>
        </div>

        <div style={{ background: COLORS.navyMid, border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: 36 }}>
          <Input label="Full Name" value={form.name} onChange={upd("name")} placeholder="John Doe" icon="👤" />
          <Input label="Email Address" type="email" value={form.email} onChange={upd("email")} placeholder="john@email.com" icon="✉️" />
          <Input label="Voter ID" value={form.voterId} onChange={upd("voterId")} placeholder="VTR-2026-XXXXXX" icon="🪪" />
          <Input label="Password" type="password" value={form.password} onChange={upd("password")} placeholder="••••••••" icon="🔑" />

          <div style={{
            background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.2)",
            borderRadius: 10, padding: "10px 14px", marginBottom: 20, fontSize: 12, color: "#fbbf24",
          }}>
            ⚠️ Your Voter ID must match government records for verification
          </div>

          <Btn onClick={handleSubmit} style={{ width: "100%" }}>Create Account</Btn>

          <p style={{ textAlign: "center", marginTop: 16, color: COLORS.gray, fontSize: 13 }}>
            Already registered?{" "}
            <button onClick={() => setPage("login")} style={{ background: "none", border: "none", color: COLORS.blueLight, cursor: "pointer", fontWeight: 600 }}>
              Login here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

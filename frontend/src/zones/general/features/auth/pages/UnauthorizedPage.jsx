import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function UnauthorizedPage() {
  return (
    <main className="container" style={{ padding: "100px 20px", textAlign: "center", maxWidth: "600px", margin: "0 auto" }}>
      <div style={{ display: "inline-flex", padding: "16px", background: "rgba(239, 68, 68, 0.1)", borderRadius: "50%", color: "#ef4444", marginBottom: "20px" }}>
        <ShieldAlert size={48} />
      </div>
      <h1 style={{ fontSize: "2rem", marginBottom: "12px", color: "var(--text)" }}>Access Restricted</h1>
      <p style={{ color: "var(--muted)", marginBottom: "28px", lineHeight: "1.6" }}>
        You don't have the required administrative permissions to access this area. If you believe this is an error, please contact your platform administrator.
      </p>
      <Link
        to="/student/dashboard"
        className="btn btn--primary"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "10px 20px",
          borderRadius: "8px",
          background: "#1a2039",
          color: "#fff",
          textDecoration: "none"
        }}
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </Link>
    </main>
  );
}


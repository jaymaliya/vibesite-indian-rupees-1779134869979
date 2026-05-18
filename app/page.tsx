"use client";
import { useRouter } from "next/navigation";
export default function Home() {
  const router = useRouter();
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "24px", background: "#fff8ef", color: "#1e1b13", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: "3rem", fontWeight: 800, color: "#7b5455" }}>Indian Rupees</h1>
      <p style={{ fontSize: "1.25rem", opacity: 0.7 }}>Premium website for selling cakes like this in indian rupees</p>
      <button onClick={() => router.push("/shop")} style={{ background: "#7b5455", color: "#fff", padding: "16px 40px", borderRadius: "8px", border: "none", fontSize: "1rem", fontWeight: 600, cursor: "pointer" }}>
        Shop Now
      </button>
    </div>
  );
}
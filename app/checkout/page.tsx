"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "../../components/CartContext";
export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [phone, setPhone] = useState(""); const [address, setAddress] = useState("");
  const shipping = totalPrice > 500 ? 0 : 99;
  const total = totalPrice + shipping;
  if (items.length === 0) return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "16px" }}>
      <p style={{ fontSize: "20px", fontWeight: 600 }}>Your cart is empty</p>
      <button onClick={() => router.push("/shop")} style={{ padding: "12px 24px", background: "#111", color: "#fff", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 600 }}>Continue Shopping</button>
    </div>
  );
  return (
    <div style={{ minHeight: "100vh", padding: "40px 24px", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "32px" }}>Checkout</h1>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "32px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {[["Full Name", name, setName], ["Email", email, setEmail], ["Phone", phone, setPhone], ["Delivery Address", address, setAddress]].map(([label, val, set]) => (
            <div key={label as string}>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#374151" }}>{label as string}</label>
              <input value={val as string} onChange={e => (set as (v: string) => void)(e.target.value)} style={{ width: "100%", padding: "10px 14px", border: "1px solid #e5e7eb", borderRadius: "8px", fontSize: "15px" }} />
            </div>
          ))}
          <button onClick={() => { if (!name || !phone || !address) return alert("Please fill all fields"); clearCart(); router.push("/"); }} style={{ padding: "14px", background: "#111", color: "#fff", border: "none", borderRadius: "10px", cursor: "pointer", fontWeight: 700, fontSize: "16px", marginTop: "8px" }}>Place Order — ₹{total.toLocaleString()}</button>
        </div>
        <div style={{ background: "#f9fafb", borderRadius: "12px", padding: "24px" }}>
          <h3 style={{ fontWeight: 700, marginBottom: "16px" }}>Order Summary</h3>
          {items.map(i => <div key={i.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", fontSize: "14px" }}><span>{i.name} × {i.quantity}</span><span>₹{(i.price * i.quantity).toLocaleString()}</span></div>)}
          <div style={{ borderTop: "1px solid #e5e7eb", paddingTop: "12px", marginTop: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "8px" }}><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", marginBottom: "8px" }}><span>Shipping</span><span>{shipping === 0 ? "FREE" : "₹99"}</span></div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "16px" }}><span>Total</span><span>₹{total.toLocaleString()}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

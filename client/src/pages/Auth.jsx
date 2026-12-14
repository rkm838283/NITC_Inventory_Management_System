import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, Boxes, Eye, EyeOff, LockKeyhole, Mail, User, Microscope } from "lucide-react";
import InventoryArt from "../components/InventoryArt";
import API from "../api/axios";

const labs = ["Machine Learning", "Image Processing", "Software System Lab", "Network Security", "Big Data"];

export default function Auth({ register = false }) {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [visible, setVisible] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      if (register) {
        await API.post("/auth/register", { ...form, role: "user" });
        navigate("/", { state: { registered: true } });
      } else {
        const { data } = await API.post("/auth/login", form);
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/dashboard");
      }
    } catch ({ response }) {
      setError(response?.data?.msg || response?.data?.errors?.[0]?.msg ||
        "The inventory service is unavailable. Please try again later.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="access">
      <section className="access-brand">
        <div className="wordmark"><Boxes size={34}/> NITC Inventory</div>
        <InventoryArt/>
        <div className="brand-caption">
          <h2>Lab equipment,<br/><span>all in one place.</span></h2>
          <p>Track assets, check availability and report issues across NIT Calicut labs.</p>
        </div>
      </section>
      <section className="access-panel">
        <form onSubmit={submit} onReset={() => { setError(""); setVisible(false); }}>
          <div className="eyebrow">Inventory portal</div>
          <h1>{register ? "Create account" : "Welcome back"}</h1>
          <p>{register ? "Enter your details to join your lab." : "Sign in to manage your lab equipment."}</p>
          {state?.registered && !register && !error && <p role="status">Account created. You can now sign in.</p>}
          {register && <label>Full name
            <span><User/><input name="name" autoComplete="name" placeholder="Your full name" required/></span>
          </label>}
          <label>Email address
            <span><Mail/><input name="email" type="email" autoComplete="email" placeholder="you@nitc.ac.in" required/></span>
          </label>
          <label htmlFor="password">Password</label>
          <div className="password-field">
            <LockKeyhole/>
            <input id="password" name="password" required minLength={register ? 6 : undefined}
              type={visible ? "text" : "password"} autoComplete={register ? "new-password" : "current-password"}
              placeholder={register ? "At least 6 characters" : "Enter your password"}/>
            <button type="button" aria-label={visible ? "Hide password" : "Show password"} onClick={() => setVisible(!visible)}>
              {visible ? <EyeOff/> : <Eye/>}
            </button>
          </div>
          {register && <label>Laboratory
            <span><Microscope/><select name="lab" required defaultValue="">
              <option disabled value="">Select your lab</option>
              {labs.map((lab, i) => <option key={lab} value={`Lab ${i + 1}`}>{lab}</option>)}
            </select></span>
          </label>}
          {error && <p role="alert">{error}</p>}
          {!register && <button type="reset" className="clear-form">Clear fields</button>}
          <button className="access-submit" disabled={busy}>
            {busy ? "Please wait..." : register ? "Create account" : "Sign in"} <ArrowRight size={19}/>
          </button>
          <footer>{register ? "Already have an account? " : "New to NITC Inventory? "}
            <Link to={register ? "/" : "/register"}>{register ? "Sign in" : "Create an account"}</Link>
          </footer>
        </form>
      </section>
    </div>
  );
}

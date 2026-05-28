import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "@/store/auth";
import { toast } from "sonner";
import logoImg from "@/assets/logo.png";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

type Mode = "login" | "signup";

function LoginPage() {
  const { login, signup, isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("login");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  if (isLoggedIn) {
    navigate({ to: "/account" });
    return null;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.email.trim() || !form.password.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    if (mode === "signup") {
      if (!form.name.trim()) { toast.error("Please enter your name"); return; }
      if (form.password.length < 6) { toast.error("Password must be at least 6 characters"); return; }
      if (form.password !== form.confirmPassword) { toast.error("Passwords do not match"); return; }
    }

    setLoading(true);
    setTimeout(() => {
      if (mode === "login") {
        const ok = login(form.email, form.password);
        if (ok) {
          toast.success("Welcome back!");
          navigate({ to: "/account" });
        } else {
          toast.error("Invalid email or password");
        }
      } else {
        const ok = signup(form.name, form.email, form.password);
        if (ok) {
          toast.success("Account created! Welcome to Aarambh.");
          navigate({ to: "/account" });
        } else {
          toast.error("An account with this email already exists");
        }
      }
      setLoading(false);
    }, 600);
  }

  return (
    <div className="bg-ivory min-h-screen flex items-center justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/">
            <img src={logoImg} alt="Aarambh" className="h-16 w-auto mx-auto" />
          </Link>
        </div>

        <div className="bg-white rounded-sm shadow-soft p-6 sm:p-8">
          {/* Tabs */}
          <div className="flex border-b border-maroon/15 mb-7">
            {(["login", "signup"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 pb-3 text-[11px] tracking-[0.28em] uppercase transition-colors ${
                  mode === m
                    ? "text-maroon border-b-2 border-maroon -mb-px"
                    : "text-foreground/50 hover:text-foreground/80"
                }`}
              >
                {m === "login" ? "Sign In" : "Create Account"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent"
                />
              </div>
            )}

            <div>
              <label className="block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder={mode === "signup" ? "Min. 6 characters" : "Your password"}
                  className="w-full border border-maroon/20 rounded-sm px-3 py-2.5 pr-10 text-sm focus:outline-none focus:border-maroon bg-transparent"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/70"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {mode === "signup" && (
              <div>
                <label className="block text-[10px] tracking-[0.28em] uppercase text-foreground/60 mb-1.5">
                  Confirm Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter password"
                  className="w-full border border-maroon/20 rounded-sm px-3 py-2.5 text-sm focus:outline-none focus:border-maroon bg-transparent"
                />
              </div>
            )}

            {mode === "login" && (
              <div className="text-right">
                <button type="button" className="text-[11px] text-maroon hover:underline tracking-[0.18em] uppercase">
                  Forgot password?
                </button>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-maroon text-primary-foreground py-3.5 text-[12px] tracking-[0.28em] uppercase hover:bg-foreground transition-colors rounded-sm disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading ? "Please wait…" : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          {mode === "login" && (
            <p className="text-center text-xs text-foreground/50 mt-5">
              New to Aarambh?{" "}
              <button onClick={() => setMode("signup")} className="text-maroon hover:underline">
                Create an account
              </button>
            </p>
          )}
          {mode === "signup" && (
            <p className="text-center text-xs text-foreground/50 mt-5">
              Already have an account?{" "}
              <button onClick={() => setMode("login")} className="text-maroon hover:underline">
                Sign in
              </button>
            </p>
          )}
        </div>

        <p className="text-center text-[10px] text-foreground/40 mt-6 tracking-[0.18em] uppercase">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
}

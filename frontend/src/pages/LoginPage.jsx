import { useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Info,
  KeyRound,
  Loader2,
  Mail,
} from "lucide-react";
import { loginUser } from "../api/authApi";

function LoginPage({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const data = await loginUser(email, password);
      onLogin(data.token);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not connect to the server"
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full rounded-xl border border-[#25302b] bg-[#161c19] py-3 pr-4 pl-10 text-sm text-[#eef2f0] outline-none transition placeholder:text-[#68776f] focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/15";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0b0e0d] px-4 py-10 text-[#eef2f0] selection:bg-emerald-500/30 selection:text-emerald-200">
      <div className="w-full max-w-[420px]">
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="mb-3.5 grid h-11 w-11 place-items-center rounded-xl border border-emerald-500/30 bg-emerald-700 text-base font-bold text-white">
            L
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#f4f7f5]">
            Lead Management System
          </h1>
        </div>

        <form
          onSubmit={handleLogin}
          className="overflow-hidden rounded-xl border border-[#1e2622] bg-[#111614] shadow-[0_2px_12px_rgba(0,0,0,0.25)]"
        >
          <div className="border-b border-[#1b221e] bg-[#131916] px-6 py-5 sm:px-7">
            <h2 className="text-lg font-bold tracking-tight text-[#f4f7f5]">
              Sign in
            </h2>
            <p className="mt-0.5 text-xs text-[#7b8a82]">
              Use your authorized operator account.
            </p>
          </div>

          <div className="p-6 sm:p-7">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold text-[#95a49c]"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68776f]"
                />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="username"
                  required
                  className={inputStyle}
                  placeholder="herebyyash@gmail.com"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-semibold text-[#95a49c]"
              >
                Password
              </label>
              <div className="relative">
                <KeyRound
                  size={16}
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#68776f]"
                />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  required
                  className={`${inputStyle} pr-11`}
                  placeholder="testing123"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((previous) => !previous)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-[#7b8a82] transition hover:bg-[#1e2622] hover:text-[#eef2f0]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {message && (
              <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-rose-500/30 bg-rose-950/40 px-4 py-3 text-sm font-medium text-rose-300">
                <AlertCircle
                  size={17}
                  className="shrink-0 text-rose-400"
                />
                <span>{message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500 active:scale-[0.99] disabled:cursor-wait disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin text-emerald-200" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign in</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            <div className="mt-5 flex items-center justify-center gap-2 border-t border-[#1b221e] pt-4 text-xs text-[#7b8a82]">
              <Info size={16} className="shrink-0 text-[#68776f]" />
              <span>Access is limited to the authorized operator.</span>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}

export default LoginPage;
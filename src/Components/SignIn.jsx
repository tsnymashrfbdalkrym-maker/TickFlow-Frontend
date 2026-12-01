import { useRef, useState } from "react";

// Demo-only credentials. Real authentication has to happen on the server.
const DEMO_ACCOUNTS = {
  "employee@tickflow.demo": {
    role: "Employee",
    home: "My Requests",
    passwords: ["TickFlow@2026", "123456"],
  },
  "support@tickflow.demo": {
    role: "TechSupport",
    home: "My Workspace",
    passwords: ["Support@2026"],
  },
  "manager@tickflow.demo": {
    role: "Manager",
    home: "Overview",
    passwords: ["TickFlow@2026", "123456"],
  },
  "admin@tickflow.demo": {
    role: "SysAdmin",
    home: "Users",
    passwords: ["TickFlow@2026", "123456"],
  },
};

export default function SignIn({
  theme = "light",
  onToggleTheme,
  onBackToLanding,
  onSuccessLogin,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(null); // { field: "email" | "password", message }
  const [infoMsg, setInfoMsg] = useState("");

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const isDark = theme === "dark";

  const fail = (field, message) => {
    setError({ field, message });
    (field === "email" ? emailRef : passwordRef).current?.focus();
  };

  const clearMessages = () => {
    setError(null);
    setInfoMsg("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setInfoMsg("");

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) return fail("email", "Enter your work email.");
    if (!password.trim()) return fail("password", "Enter your password.");

    const entry = DEMO_ACCOUNTS[trimmedEmail];
    if (!entry || !entry.passwords.includes(password)) {
      // One message for both cases, so it doesn't reveal which emails exist.
      return fail("password", "Email or password is incorrect.");
    }

    // Keep the passwords out of the session object.
    const { passwords, ...account } = entry;
    setError(null);
    onSuccessLogin?.({ email: trimmedEmail, ...account });
  };

  const handleForgotPassword = () => {
    setError(null);
    setInfoMsg("Please contact your system administrator to reset your password.");
  };

  const describedBy = (field) =>
    error?.field === field ? "loginError" : undefined;

  return (
    <main
      id="loginScreen"
      className="grid min-h-dvh grid-cols-1 bg-surface text-ink md:grid-cols-[1.05fr_0.95fr]"
    >
      {/* Brand panel */}
      <div className="flex flex-col justify-between gap-10 bg-gradient-to-br from-[#102038] via-[#0d192b] to-[#091220] p-6 text-white sm:p-10 md:min-h-dvh md:p-16 dark:from-[#0c1728] dark:via-[#091220] dark:to-[#060c16]">
        <div className="flex items-center gap-3 text-xl font-extrabold tracking-tight">
          <span className="flex h-9 w-9 items-center justify-center rounded-[11px] border border-white/25 bg-white/10 text-sm font-extrabold">
            T
          </span>
          TickFlow
        </div>

        <div className="max-w-[520px]">
          <h1 className="mb-4 text-3xl leading-[1.12] font-extrabold tracking-tight sm:text-5xl">
            Support, organized.
            <br />
            Work, uninterrupted.
          </h1>
          <p className="hidden max-w-[460px] leading-relaxed text-slate-300 sm:block sm:text-base">
            Submit requests, follow your tickets, work with your team and keep
            service on target, all from one workspace.
          </p>
        </div>

        <p className="hidden text-xs text-slate-400 md:block">
          © 2026 TickFlow. All rights reserved.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-col justify-center bg-surface px-6 py-8 sm:px-10 md:py-10">
        <div className="mx-auto w-full max-w-[420px]">
          <div className="mb-8 flex items-center justify-between gap-3">
            <button type="button" onClick={onBackToLanding} className="link text-xs">
              ← Back to TickFlow
            </button>

            {typeof onToggleTheme === "function" && (
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                className="btn btn-secondary h-9 px-3 text-xs"
              >
                {isDark ? "Light mode" : "Dark mode"}
              </button>
            )}
          </div>

          <p className="eyebrow mb-2">Welcome back</p>
          <h2 className="mb-1 text-2xl font-bold tracking-tight sm:text-[27px]">
            Sign in to your account
          </h2>
          <p className="mb-7 text-sm text-muted">
            Enter your work email and password to continue.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="loginEmail" className="mb-1.5 block text-xs font-bold">
                Work email
              </label>
              <input
                ref={emailRef}
                id="loginEmail"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearMessages();
                }}
                placeholder="name@company.com"
                aria-invalid={error?.field === "email"}
                aria-describedby={describedBy("email")}
                className="field"
              />
            </div>

            <div>
              <label htmlFor="loginPassword" className="mb-1.5 block text-xs font-bold">
                Password
              </label>
              <div className="relative">
                <input
                  ref={passwordRef}
                  id="loginPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    clearMessages();
                  }}
                  placeholder="Enter your password"
                  aria-invalid={error?.field === "password"}
                  aria-describedby={describedBy("password")}
                  className="field pr-16"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                  className="link absolute inset-y-0 right-0 px-3.5 text-xs"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="text-right">
              <button type="button" onClick={handleForgotPassword} className="link text-xs">
                Forgot password?
              </button>
            </div>

            {error && (
              <p id="loginError" role="alert" className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                {error.message}
              </p>
            )}

            {infoMsg && (
              <p role="status" className="text-xs font-semibold text-brand-ink">
                {infoMsg}
              </p>
            )}

            <button type="submit" className="btn btn-primary mt-2 h-[46px] w-full text-sm">
              Sign in
            </button>
          </form>
        </div>

        <p className="mt-10 text-center text-xs text-muted md:hidden">
          © 2026 TickFlow. All rights reserved.
        </p>
      </div>
    </main>
  );
}



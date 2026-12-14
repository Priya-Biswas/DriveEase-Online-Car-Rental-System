import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useAppContext } from "../../context/AppContext";

const inputStyle = "mt-1.5 w-full rounded-lg border border-borderColor bg-light px-3 py-2.5";

export default function Login() {
  const { setShowLogin, axios, setToken, navigate } = useAppContext();
  const dialog = useRef(null);
  const [registering, setRegistering] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const modal = dialog.current;
    modal.showModal();
    return () => modal.close();
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const name = form.elements.name?.value.trim();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value;
    const nextErrors = {};

    if (registering && !name) nextErrors.name = "Enter your name.";
    if (!email || !form.elements.email.validity.valid) nextErrors.email = "Enter a valid email address.";
    if (!password) nextErrors.password = "Enter your password.";
    else if (registering && password.length < 8) nextErrors.password = "Use at least 8 characters.";
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      form.elements[firstInvalid].focus();
      return;
    }

    setSubmitting(true);
    try {
      const action = registering ? "register" : "login";
      const { data } = await axios.post(`/api/user/${action}`, { name, email, password });
      if (!data.success) {
        const invalidLogin = ["User not found", "Invalid Credentials"].includes(data.message);
        setErrors({ form: invalidLogin ? "Email or password is incorrect." : data.message });
        return;
      }

      setToken(data.token);
      localStorage.setItem("token", data.token);
      navigate("/");
      setShowLogin(false);
    } catch {
      setErrors({ form: "Could not reach DriveEase. Try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="login-title"
      onCancel={(event) => { event.preventDefault(); setShowLogin(false); }}
      onClick={(event) => { if (event.target === event.currentTarget) setShowLogin(false); }}
      className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-borderColor bg-surface text-slate-900 shadow-2xl backdrop:bg-slate-950/65"
    >
      <motion.form noValidate onSubmit={onSubmit} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="relative grid gap-4 p-6 sm:p-8">
        <button type="button" aria-label="Close sign-in popup" onClick={() => setShowLogin(false)} className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full text-2xl text-gray-600 hover:bg-light">×</button>
        <h2 id="login-title" className="pr-10 text-2xl font-semibold">{registering ? "Create an account" : "Log in to DriveEase"}</h2>
        {registering && (
          <label className="text-sm font-medium">
            Name
            <input className={inputStyle} name="name" autoComplete="name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "login-name-error" : undefined} />
            {errors.name && <span id="login-name-error" role="alert" className="mt-1 block text-feedback">{errors.name}</span>}
          </label>
        )}
        <label className="text-sm font-medium">
          Email
          <input className={inputStyle} name="email" type="email" autoComplete="email" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "login-email-error" : undefined} />
          {errors.email && <span id="login-email-error" role="alert" className="mt-1 block text-feedback">{errors.email}</span>}
        </label>
        <label className="text-sm font-medium">
          Password
          <input key={String(registering)} className={inputStyle} name="password" type="password" autoComplete={registering ? "new-password" : "current-password"} required aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "login-password-error" : undefined} />
          {errors.password && <span id="login-password-error" role="alert" className="mt-1 block text-feedback">{errors.password}</span>}
        </label>
        <p className="text-sm text-gray-600">
          {registering ? "Already have an account? " : "New to DriveEase? "}
          <button type="button" disabled={submitting} className="font-medium text-primary" onClick={() => { setRegistering(!registering); setErrors({}); }}>
            {registering ? "Log in" : "Create an account"}
          </button>
        </p>
        {errors.form && <p role="alert" className="text-sm text-feedback">{errors.form}</p>}
        <button type="submit" disabled={submitting} className="rounded-lg bg-primary px-4 py-2.5 font-medium text-on-primary hover:bg-primary-dull disabled:opacity-60">
          {submitting ? "Please wait…" : registering ? "Create account" : "Log in"}
        </button>
      </motion.form>
    </dialog>
  );
}

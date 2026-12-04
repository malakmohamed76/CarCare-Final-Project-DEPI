import { useContext, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { profileContext } from "../../contexts/profileContext"
import { clearDemoUser, getDefaultRouteForRole, saveDemoUser } from "../../data/bookingStore"
import { getMe, loginUser, signupUser } from "../../services/api"
import "./login.css"

const ROLE_META = {
  customer: {
    label: "Customer",
    submitLogin: "Log in as customer",
    submitRegister: "Create customer account",
    defaultRoute: getDefaultRouteForRole("customer"),
  },
  provider: {
    label: "Provider",
    submitLogin: "Log in as provider",
    submitRegister: "Create provider account",
    defaultRoute: getDefaultRouteForRole("provider"),
  },
  admin: {
    label: "Admin",
    submitLogin: "Log in as admin",
    submitRegister: "Create admin account",
    defaultRoute: getDefaultRouteForRole("admin"),
  },
}

function Login({ initialMode = "login" }) {
  const navigate = useNavigate()
  const location = useLocation()
  const profile = useContext(profileContext)
  const mode = location.pathname === "/register" ? "register" : initialMode
  const isLogin = mode === "login"

  const [role, setRole] = useState("customer")
  const [quickRoleHint, setQuickRoleHint] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const currentRole = ROLE_META[role] || ROLE_META.customer

  function changeMode(nextMode) {
    setQuickRoleHint("")
    setErrorMessage("")
    navigate(nextMode === "login" ? "/login" : "/register", {
      replace: true,
      state: location.state,
    })
  }

  function selectQuickRole(nextRole) {
    setRole(nextRole)
    setErrorMessage("")
    setQuickRoleHint(`Selected ${ROLE_META[nextRole].label} sign-in — enter credentials and submit.`)
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage("")

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") || "").trim()
    const password = String(formData.get("password") || "")
    const confirmPassword = String(formData.get("confirmPassword") || "")

    if (!isLogin && password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please check and try again.")
      return
    }

    const fallbackName =
      String(formData.get("fullName") || "").trim() ||
      email.split("@")[0] ||
      currentRole.label
    const requestedRole = String(formData.get("role") || "customer")
    const selectedRole = requestedRole === "provider" ? "provider" : "customer"

    setIsSubmitting(true)
    let resolvedName = fallbackName
    let resolvedRole = "customer"
    let resolvedId = undefined
    let apiResponse

    try {
      apiResponse = isLogin
        ? await loginUser(email, password)
        : await signupUser(fallbackName, email, password, selectedRole)

      if (!apiResponse?.authToken) {
        setErrorMessage("Authentication succeeded without a token. Please verify the Xano /auth response.")
        return
      }

      const me = apiResponse.user || (await getMe())
      if (!["customer", "provider", "admin"].includes(me?.role)) {
        clearDemoUser()
        setErrorMessage("Your account role could not be verified. Please contact your administrator.")
        return
      }

      if (me?.name) resolvedName = me.name
      resolvedRole = me.role
      if (me?.id) resolvedId = me.id
    } catch (err) {
      if (apiResponse?.authToken) {
        clearDemoUser()
      }
      setErrorMessage(err?.message || "Unable to sign in. Please check your credentials and try again.")
      return
    } finally {
      setIsSubmitting(false)
    }

    const savedUser = saveDemoUser({
      ...(resolvedId ? { id: resolvedId } : {}),
      name: resolvedName,
      email,
      role: resolvedRole,
    })

    if (profile) {
      const parts = resolvedName.trim().split(/\s+/)
      profile.setFirstName(parts[0] || resolvedName)
      profile.setLastName(parts.slice(1).join(" "))
      if (email) {
        profile.setEmail(email)
      }
    }

    const from = location.state?.from
    const fromPath = typeof from === "string"
      ? from
      : from?.pathname
        ? `${from.pathname}${from.search || ""}`
        : null
    const targetRoute = fromPath || (ROLE_META[savedUser.role]?.defaultRoute ?? "/")
    navigate(targetRoute, { replace: true })
  }

  return (
    <main className="auth-page">
      <section
        className={`auth-card ${isLogin ? "" : "is-register"}`}
        aria-label="Car Care account"
      >
        <div className="auth-visual">
          <div className="auth-brand">Car Care</div>
          <div className="auth-visual-copy" key={mode}>
            <p className="auth-eyebrow">
              {isLogin ? "CARE THAT GOES THE EXTRA MILE" : "WELCOME TO CAR CARE"}
            </p>
            <h1>
              {isLogin ? (
                <>
                  A little care.
                  <br />
                  A smoother journey.
                </>
              ) : (
                <>
                  Better care for
                  <br />
                  every journey.
                </>
              )}
            </h1>
            <p>
              {isLogin
                ? "Keep your car in great shape with trusted care, whenever you need it."
                : "Create an account to find trusted care for your car."}
            </p>
          </div>
        </div>

        <div className="auth-content">
          <div className="auth-form-wrap" key={mode}>
            <div
              className={`auth-mode-switch ${isLogin ? "" : "is-register"}`}
              aria-label="Choose account action"
            >
              <button
                className={isLogin ? "active" : ""}
                type="button"
                aria-pressed={isLogin}
                onClick={() => changeMode("login")}
              >
                Log in
              </button>
              <button
                className={!isLogin ? "active" : ""}
                type="button"
                aria-pressed={!isLogin}
                onClick={() => changeMode("register")}
              >
                Create account
              </button>
            </div>

            <p className="auth-eyebrow auth-eyebrow-green">
              {isLogin ? "WELCOME BACK" : "GET STARTED"}
            </p>
            <h2>{isLogin ? "Log in to your account" : "Create your account"}</h2>
            <p className="auth-subtitle">
              {isLogin
                ? `Enter your ${currentRole.label.toLowerCase()} details to continue.`
                : "Add your details to get started."}
            </p>

            <form className="auth-form" onSubmit={handleSubmit}>
              {!isLogin && (
                <>
                  <label htmlFor="fullName">Full name</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />

                  <label htmlFor="role">Account type</label>
                <select
                    id="role"
                    name="role"
                    className="auth-select"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="customer">Customer</option>
                    <option value="provider">Service Provider</option>
                  </select>
                </>
              )}

              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
              />

              {isLogin ? (
                <>
                  <div className="auth-password-heading">
                    <label htmlFor="password">Password</label>
                    <a href="#forgot-password">Forgot password?</a>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                  />
                </>
              ) : (
                <>
                  <label htmlFor="password">Password</label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Create a password"
                    autoComplete="new-password"
                    required
                  />

                  <label htmlFor="confirmPassword">Confirm password</label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    placeholder="Enter your password again"
                    autoComplete="new-password"
                    required
                  />
                </>
              )}

              {errorMessage && (
                <p className="auth-error" role="alert">
                  {errorMessage}
                </p>
              )}

              <button
                className="auth-submit"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Signing in..."
                  : isLogin
                    ? currentRole.submitLogin
                    : currentRole.submitRegister}
              </button>

              {isLogin && (
                <>
                  <div className="auth-role-actions" aria-label="Role login options">
                    <button
                      type="button"
                      className={`auth-role-btn ${role === "customer" ? "is-selected" : ""}`}
                      onClick={() => selectQuickRole("customer")}
                    >
                      Customer
                    </button>
                    <button
                      type="button"
                      className={`auth-role-btn ${role === "provider" ? "is-selected" : ""}`}
                      onClick={() => selectQuickRole("provider")}
                    >
                      Provider
                    </button>
                    <button
                      type="button"
                      className={`auth-role-btn ${role === "admin" ? "is-selected" : ""}`}
                      onClick={() => selectQuickRole("admin")}
                    >
                      Admin
                    </button>
                  </div>
                  {quickRoleHint && (
                    <p className="auth-role-hint">{quickRoleHint}</p>
                  )}
                </>
              )}

              <div>
                <div className="row">
                  <div className="col-12">
                    <p className="auth-legal">
                      By continuing, you agree to our{" "}
                      <a href="#terms">Terms of Service</a> and{" "}
                      <a href="#privacy">Privacy Policy</a>.
                    </p>
                  </div>
                </div>
              </div>
            </form>

            <p className="auth-switch">
              {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                type="button"
                onClick={() => changeMode(isLogin ? "register" : "login")}
              >
                {isLogin ? "Create an account" : "Log in"}
              </button>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Login
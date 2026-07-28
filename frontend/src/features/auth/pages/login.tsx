import GoogleButton from "../components/google-button";
import cover from "../../../assets/cover.png";

/**
 * Renders the login page.
 */
export const LoginPage = () => {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Left Column - 30% Width */}
      <aside
        className="relative hidden md:flex md:w-3/10 flex-col justify-center bg-cover bg-center overflow-hidden p-12 text-white"
        style={{ backgroundImage: `url(${cover})` }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Content */}
        <div className="relative z-10 rounded-2xl bg-black/0 p-3 backdrop-blur-xs">
          <p className="mb-3 text-3xl font-bold tracking-tight">
            Better care starts with better records.
          </p>

          <p className="max-w-md text-zinc-300">
            Secure digital health records you can access and share whenever your
            pet needs care.
          </p>
        </div>
      </aside>

      {/* Right Column - 70% Width */}
      <main className="w-full md:w-7/10 flex flex-col bg-white p-6 md:p-8 justify-center">
        {/* Add the logo from assets put it in the uppder left side of the right column */}
        <div className="absolute -top-7">
          <img src="src/assets/doc.webp" alt="Logo" className="h-40 w-40" />
        </div>
        {/* Inner Container */}
        <div className="flex justify-center">
          <div className="w-full max-w-md">
            {/* LoginForm component */}
            <div className="flex flex-col justify-center">
              <h1 className="text-2xl font-semibold mb-2">
                Login to your account
              </h1>
              <h2 className="text-zinc-500 mb-5">
                Dont have an account?{" "}
                <a className="text-black font-semibold" href="/register">
                  Sign up
                </a>
              </h2>
              <GoogleButton />
              {/* separator */}
              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="bg-white px-2 text-zinc-500">OR</span>
                </div>
              </div>

              <h1>Email</h1>
              <input
                type="email"
                className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
                placeholder="you@example.com"
              />

              <h1>Password</h1>
              <input
                type="password"
                className="border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-accent-hover mb-4"
                placeholder="••••••••"
              />

              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox h-4 w-4 text-blue-500 focus:ring-blue-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-zinc-600">Remember me</span>
              </label>

              <button className="mt-4 w-full rounded-md bg-accent py-2 px-4 text-white hover:bg-accent-hover transition">
                Login
              </button>

              <p className="mt-6 text-sm text-zinc-500 text-center">
                By continuing, you agree to our{" "}
                <a className="font-semibold underline" href="/terms">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a className="font-semibold underline" href="/privacy">
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

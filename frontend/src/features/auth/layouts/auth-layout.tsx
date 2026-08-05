import { Outlet } from "react-router-dom";
import cover from "../../../assets/cover.png";

export const AuthLayout = () => {
  return (
    <div className="flex min-h-screen w-full">
      {/* Left Column - 30% Width */}
      <aside
        className="sticky hidden md:flex md:w-3/10 flex-col justify-end bg-cover bg-center overflow-hidden p-8 text-white max-h-screen top-0"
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
      <main className="w-full md:w-7/10 flex flex-col bg-white p-4 md:p-6">
        {/* Add the logo from assets put it in the uppder left side of the right column */}
        <div className="mb-10 -ml-2">
          <img src="/pawlogo.png" alt="Logo" className="h-10 w-45" />
        </div>
        {/* Inner Container */}
        <div className="flex justify-center flex-1 items-center">
          <div className="w-full max-w-md">
            {/* LoginForm component */}
            <Outlet />
            {/* Terms and Privacy */}
            <p className="mt-6 text-sm text-zinc-500 text-center">
              By continuing, you agree to our{" "}
              <a className="underline" href="/terms">
                Terms of Service
              </a>{" "}
              and{" "}
              <a className="underline" href="/privacy">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

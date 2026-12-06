import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Log In | TutorLoop",
  description: "Log in to your TutorLoop account.",
};

export default function LoginPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-[#E3DAC9] px-4 py-16 dark:bg-black">
      <div className="w-full max-w-md">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h1 className="card-title text-2xl">Welcome back</h1>
            <p className="text-sm opacity-70">
              Log in to continue learning on TutorLoop.
            </p>

            <form className="mt-4 flex flex-col gap-4">
              <label className="form-control">
                <div className="label">
                  <span className="label-text">Email</span>
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="input input-bordered"
                  required
                />
              </label>

              <label className="form-control">
                <div className="label">
                  <span className="label-text">Password</span>
                </div>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  className="input input-bordered"
                  required
                />
              </label>

              <div className="flex items-center justify-between text-sm">
                <label className="label cursor-pointer gap-2 py-0">
                  <input
                    type="checkbox"
                    name="remember"
                    className="checkbox checkbox-sm"
                  />
                  <span className="label-text">Remember me</span>
                </label>
                <a href="#" className="link link-hover">
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="btn btn-primary mt-2">
                Log In
              </button>
            </form>

            <div className="divider text-sm">New to TutorLoop?</div>

            <Link href="/signup" className="btn btn-ghost">
              Create an account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

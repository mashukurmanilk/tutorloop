import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign Up | TutorLoop",
  description: "Create your TutorLoop account and start learning.",
};

export default function SignUpPage() {
  return (
    <div className="flex flex-1 items-center justify-center bg-[#E3DAC9] px-4 py-16 dark:bg-black">
      <div className="w-full max-w-md">
        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h1 className="card-title text-2xl">Create an account</h1>
            <p className="text-sm opacity-70">
              Join TutorLoop and start learning with your peers.
            </p>

            <form className="mt-4 flex flex-col gap-4">
              <label className="form-control">
                <div className="label">
                  <span className="label-text">Name</span>
                </div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  className="input input-bordered"
                  required
                />
              </label>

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

              <button type="submit" className="btn btn-primary mt-2">
                Sign Up
              </button>
            </form>

            <div className="divider text-sm">Already have an account?</div>

            <Link href="/login" className="btn btn-ghost">
              Log In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

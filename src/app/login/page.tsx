import Image from "next/image";
import AuthFooter from "../components/AuthFooter";

export default function LoginPage() {
  return (
    <div className="flex h-dvh flex-col items-center justify-center overflow-hidden bg-black px-6 text-center text-white">
      <main className="flex w-full max-w-sm flex-col items-center gap-8">
        {/* brand Word mark */}
        <Image
          className=" w-75"
          src="/devmash.png"
          alt="Next.js logo"
          width={150}
          height={20}
        />

        {/* Headline */}
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight">
            Sign in to{" "}
            <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[0.9em]">
              DevMash
            </span>
          </h2>

          {/* Subtext */}
          <p className="text-sm leading-relaxed text-zinc-400">
            Connect your developer account to search profiles, inspect repos,
            and manage your activities in one place.
          </p>
        </div>

        {/* Auth Action Buttons */}
        <div className="flex w-full flex-col gap-3 pt-2">
          <button 
            type="button"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-black transition hover:bg-zinc-200"
          >
            {/* replace with github icon */}
            <Image width={12} height={18} src="/github.svg" alt="GitHub Icon" className="h-5 w-5" />
            <span className="text-lg">Continue with GitHub</span>
          </button>

          <button 
            type="button"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/50 bg-transparent px-5 text-sm font-medium text-white transition hover:bg-white/10"
          >
            <Image width={40} height={40} src="/gitlab.svg" alt="GitLab Icon" className="h-5 w-5" />
            <span className="text-lg">Continue with GitLab</span>
          </button>
        </div>

        <AuthFooter 
          noticeText= 'Don&apos;t have an account?'
          linkText = 'Create Account'
          route = '/signup'
        />

      </main>
    </div>
  );
}


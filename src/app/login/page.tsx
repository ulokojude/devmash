import Image from "next/image";
import AuthFooter from "../components/AuthFooter";
import AuthHeader from "../components/AuthHeader";

export default function LoginPage() {
  return (
    <div className="flex h-dvh flex-col items-center justify-center overflow-hidden bg-black px-6 text-center text-white">
      <main className="flex w-full max-w-sm flex-col items-center gap-8">
        {/* brand Word mark */}
        <div>
          
          <AuthHeader pageTitle = 'Sign in to DevMash' />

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
          noticeText= "Don't have an account?"
          linkText = 'Create Account'
          route = '/signup'
        />

      </main>
    </div>
  );
}


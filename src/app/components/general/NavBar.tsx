import Link  from "next/link";

// For an active link, let link text be white

export default function Navbar() {  
  return (
    <header className="w-full bg-[#0A0A0A] border-b border-white/10" >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 sm:px-10">
        {/* Logo */}
        <Link 
          href="/"
          className="text-2xl font-bold tracking-tight text-white transition-opacity hover:opacity-90"
          >
            Devmash
          </Link>

          {/* NAv links */}
          <div className="flex items-center gap-8 sm:gap-10">
            <div className="hidden items-center gap-8 text-[15px] font-normal text-neutral-400 md:flex">
              <Link href="#" className="transition-colors hover:text-white">Discover</Link>
              <Link href="#" className="transition-colors hover:text-white">link 2</Link>
              <Link href="#" className="transition-colors hover:text-white">link n</Link>
            </div>

            <a
              href="#signin"
              className="inline-flex h-12 min-w-6 items-center rounded-full bg-[#1C1C1C] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#282828]"
            >
              Sign in
            </a>
          </div>
      </nav>
    </header>
  );
}


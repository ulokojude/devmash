'use client'

import Link from "next/link";

type AuthFooterPaameter = {
  linkText: string ;
  noticeText: string ;
  route: string ;
}

export default function AuthFooter ({linkText, noticeText, route }: AuthFooterPaameter) {
  return (
    <div className="text-center mt-5 text-sm text-neutral-500">
      ${noticeText}{" "}
      <Link href={`${route}`} className="text-white hover:underline font-medium ml-1">
        ${linkText}
      </Link>
    </div>
  );
}


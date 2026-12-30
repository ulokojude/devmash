'use client'

import Link from "next/link";

import { AuthFooterParameter } from "../../types";


export default function AuthFooter ({linkText, noticeText, route }: AuthFooterParameter) {
  return (
    <div className="text-center mt-5 text-sm text-neutral-500">
      {noticeText}{" "}
      <Link href={`${route}`} className="text-white hover:underline font-medium ml-1">
        {linkText}
      </Link>
    </div>
  );
}


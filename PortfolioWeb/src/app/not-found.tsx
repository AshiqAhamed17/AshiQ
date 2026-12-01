import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[1140px] flex-col justify-center gap-4 px-6">
      <p className="text-mute">
        <span className="text-foreground">ashiq@eth</span> ~ › cd {"<this page>"}
      </p>
      <p className="text-sev">cd: no such file or directory</p>
      <p className="font-sans text-base text-soft">The page you were looking for isn&apos;t here, or it moved in the redesign.</p>
      <Link href="/" className="w-fit border border-line px-3.5 py-2 hover:border-foreground">
        cd ~ ↵
      </Link>
    </main>
  );
}

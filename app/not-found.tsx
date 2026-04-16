import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container flex min-h-screen flex-col items-center justify-center gap-6 text-center">
      <p className="section-label">404</p>
      <div className="space-y-3">
        <h1 className="text-4xl font-bold tracking-[-0.04em] text-foreground">
          Sahifa topilmadi
        </h1>
        <p className="max-w-md text-muted-foreground">
          Siz qidirgan sahifa mavjud emas yoki boshqa manzilga ko&apos;chirilgan.
        </p>
      </div>
      <Link
        href="/"
        className="inline-flex items-center rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground hover:bg-background"
      >
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}

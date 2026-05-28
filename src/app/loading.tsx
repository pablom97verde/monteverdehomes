import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="pt-20">
      <Skeleton className="h-[680px] w-full" />
      <section className="mx-auto grid max-w-[1440px] gap-gutter px-margin-mobile py-section-gap md:grid-cols-3 md:px-margin-desktop">
        <Skeleton className="h-[520px]" />
        <Skeleton className="h-[520px]" />
        <Skeleton className="h-[520px]" />
      </section>
    </main>
  );
}

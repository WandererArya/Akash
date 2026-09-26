import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="container-av flex min-h-[80dvh] flex-col items-start justify-center gap-8 pt-24">
      <p className="label">404</p>
      <h1 className="text-h1 font-semibold">
        <Placeholder>404 page copy not provided</Placeholder>
      </h1>
      <div className="flex flex-wrap gap-4">
        <Button href="/">Home</Button>
        <Button href="/solutions" variant="secondary">
          Explore Solutions
        </Button>
      </div>
    </section>
  );
}

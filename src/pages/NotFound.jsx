import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-5 pt-32 pb-24 text-center sm:pt-40">
      <p className="label-xs">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold tracking-[-0.02em] text-navy sm:text-4xl">
        This address doesn't exist
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-body">
        The page you were looking for has moved or was never here. The portfolio is a good place to
        start again.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Button to="/">Back to home</Button>
        <Button to="/properties" variant="outline">
          View properties
        </Button>
      </div>
    </section>
  );
}

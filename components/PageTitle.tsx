export default function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
      {children}
    </h1>
  );
}

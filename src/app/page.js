import Atlas from "./Atlas";

export default function Home() {
  return (
    <>
      <main
        id="top"
        className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center text-white"
      >
        <p className="text-sm tracking-[0.4em] text-amber-200/70">
          NATIONAL MUSEUM · COLOMBO
        </p>

        <h1 className="mt-6 font-serif text-5xl md:text-7xl">
          150 Years → 40,000 Years
        </h1>

        <p className="mt-6 max-w-xl text-lg text-gray-400">
          A journey through the history of Sri Lanka, from the caves of
          Pahiyangala to the great tanks of the ancient kingdoms.
        </p>

        <a
          href="#timeline"
          className="mt-10 rounded-full bg-amber-200 px-8 py-3 font-medium text-black transition hover:bg-amber-100"
        >
          Begin the Journey
        </a>
      </main>

      <Atlas />
    </>
  );
}

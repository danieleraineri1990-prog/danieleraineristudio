
import Head from "next/head";
import Link from "next/link";

export default function PiccoliFormati() {
  return (
    <div className="min-h-screen bg-white text-black px-6 py-8">
      <Head>
        <title>PICCOLI FORMATI | DANIELE RAINERI STUDIO</title>
      </Head>
      <header className="max-w-5xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl uppercase tracking-tight">
          DANIELE RAINERI STUDIO
        </Link>
        <Link href="/" className="text-sm uppercase underline">
          Back
        </Link>
      </header>
      <main className="max-w-5xl mx-auto mt-16">
        <h1 className="text-2xl uppercase tracking-wide mb-8">
          PICCOLI FORMATI
        </h1>
      </main>
    </div>
  );
}

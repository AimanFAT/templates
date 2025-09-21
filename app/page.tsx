// src/app/page.tsx
import Image from "next/image";

const Home = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
      <Image src="/hero.png" alt="Hero" width={300} height={300} className="rounded-2xl shadow-md"/>
    </main>
  );
};

export default Home;

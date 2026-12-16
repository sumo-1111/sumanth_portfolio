import portfolioData from "@/data.json";
import { data } from "@/types/main";
import { FaNodeJs } from "react-icons/fa";
import HomePage from "./HomePage";

async function getData(): Promise<data> {
  if (process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL) {
    try {
      const DB_URL = process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL + '/.json';
      const res = await fetch(DB_URL, { cache: 'no-store' });
      if (res.ok) {
        const remoteData = await res.json();
        if (remoteData) return remoteData;
      }
    } catch {
      // Fall back to local data.json when Firebase is unavailable
    }
  }
  return portfolioData as unknown as data;
}

export default async function Page() {
  const data = await getData();

  return (
    <>
      {data ? (
        <HomePage data={data} />
      ) : (
        <div className='h-screen w-screen flex flex-col items-center justify-center gap-5 text-violet-600 fixed z-30 bg-gray-100 dark:bg-grey-900'>
          <FaNodeJs size={100} className='animate-pulse' />
          <p className='animate-pulse text-xl'>Loading...</p>
        </div>
      )}
    </>
  );
}

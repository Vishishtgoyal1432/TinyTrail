import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
    <main>
      <section className="grid grid-cols-2 h-[50vh]">
      <div className="  flex  flex-col justify-center items-center">
        <p className="font-black text-2xl">Best URL shortner in the market </p>
        <p className="font-bold">We are the most straight forwed URL shortner </p>

        <ul className='flex  items-center gap-5  mt-5'>
                        <Link href="https://github.com/Vishishtgoyal1432" target="_blank"><li><button><Image
                            src="/github.svg"
                            alt="GitHub"
                            width={34}
                            height={34}
                        /></button>
                        </li></Link>
                        <Link href="/shorten"><li className='bg-purple-200 h-10 w-25 flex justify-center items-center rounded-2xl' > <button>Try now</button></li></Link>
                    </ul>

      </div>
      <div className=" flex justify-center items-center relative">
        <Image
                    src="/vector.png"
                    alt="Vector"
                    fill={true}
                />
      </div>
      </section>
    </main>
    </>
  );
}

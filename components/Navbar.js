import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
const Navbar = () => {
    return (
        <nav className='bg-purple-100 h-15 flex justify-around items-center p-4'>
            <div className="logo  ">
                <img src="/logo.png" alt="" className='h-28 ' />
            </div>
            <ul className='flex justify-center items-center gap-6 font-bold  '>
                <Link href="/"><li>Home</li></Link>
                <Link href="/about"><li>About</li></Link>
                <Link href="/shorten"><li>Shorten</li></Link>
                <Link href="/contact"><li>Contact us </li></Link>

            </ul>
            <ul className='flex  items-center gap-5 '>
                <Link href="https://github.com/Vishishtgoyal1432" target='_blank'><li><button><Image
                    src="/github.svg"
                    alt="GitHub"
                    width={34}
                    height={34}
                /></button></li></Link>
                <Link href="/generate"><li className='bg-purple-200 h-10 w-25 flex justify-center items-center rounded-2xl' > <button>Generate</button></li></Link>
            </ul>
        </nav>
    )
}

export default Navbar

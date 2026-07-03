import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
const contact  = () => {
  return (<>
  <section className="min-h-screen flex items-center justify-center px-6 py-16">
    <div className="max-w-5xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

      {/* Left Side */}
      <div className="bg-green-600 text-white p-10 flex flex-col justify-center">
        <h1 className="text-5xl font-extrabold mb-4">
          Let's Connect 👋
        </h1>

        <p className="text-green-100 leading-7">
          Have a question, found a bug, or have an idea to improve TinyTrail?
          I'd love to hear from you. Feel free to reach out through any of the
          contact methods below.
        </p>

        <div className="mt-10 space-y-6">

          <div>
            <p className="text-sm uppercase tracking-wider text-green-200">
              Developer
            </p>
            <h2 className="text-2xl font-semibold">
              Vishisht Goyal
            </h2>
          </div>

          <div>
            <p className="text-sm uppercase tracking-wider text-green-200">
              Email
            </p>

            <a
              href="mailto:goyalonhost1432@gmail.com"
              className="text-lg hover:underline"
            >
              goyalonhost1432@gmail.com
            </a>
          </div>

          <div>
            <p className="text-sm uppercase tracking-wider text-green-200">
              Phone
            </p>

            <a
              href="tel:+919425313456"
              className="text-lg hover:underline"
            >
              +91 9425313456
            </a>
          </div>

        </div>
      </div>

      {/* Right Side */}
      <div className="p-10 flex flex-col items-center justify-center">

        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          Find Me Online
        </h2>

        <p className="text-gray-500 text-center max-w-sm">
          Check out my GitHub to explore TinyTrail's source code and other
          projects I've built.
        </p>

         <Link className='mt-10' href="https://github.com/Vishishtgoyal1432" target='_blank'><button><Image
                    src="/github.svg"
                    alt="GitHub"
                    
                    width={34}
                    height={34}
                /></button></Link>

        <div className="mt-12 w-full bg-green-50 rounded-2xl p-6 border border-green-100">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            About TinyTrail
          </h3>

          <p className="text-gray-600 leading-7">
            TinyTrail is a modern URL shortener built with Next.js and MongoDB,
            designed to create clean, memorable links in seconds with a fast,
            simple, and responsive user experience.
          </p>
        </div>

      </div>

    </div>
  </section>
</>
  )
}

export default contact

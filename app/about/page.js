import React from 'react'
import Link from 'next/link'
const about = () => {
  return (<>
  
    {/* <main className="min-h-screen bg-gradient-to-b from-green-50 to-white"> */}
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
          About TinyTrail
        </span>

        <h1 className="text-5xl md:text-6xl font-extrabold mt-6 text-gray-900">
          Every Long Journey
          <span className="text-green-600"> Starts with a Tiny Trail.</span>
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
          TinyTrail is a fast, lightweight URL shortener that transforms long,
          messy URLs into clean, memorable links. Share smarter, faster, and
          with confidence.
        </p>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">⚡</div>
            <h2 className="text-2xl font-bold mb-3">Lightning Fast</h2>
            <p className="text-gray-600">
              Generate short links instantly with a clean and intuitive
              experience.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">✨</div>
            <h2 className="text-2xl font-bold mb-3">Custom URLs</h2>
            <p className="text-gray-600">
              Choose your own unique short links instead of random characters.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="text-5xl mb-4">🔒</div>
            <h2 className="text-2xl font-bold mb-3">Secure Redirects</h2>
            <p className="text-gray-600">
              Every shortened link is stored securely and redirects users
              instantly.
            </p>
          </div>

        </div>
      </section>

      {/* Mission */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Our Mission
          </h2>

          <p className="text-lg text-gray-600 leading-8">
            We built TinyTrail with one goal in mind—making link sharing simple.
            Whether you're a student, developer, content creator, or business,
            TinyTrail helps you create clean and shareable URLs in seconds.
          </p>
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center mb-14">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-10 text-center">

          <div>
            <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
              1
            </div>
            <h3 className="text-2xl font-semibold mt-6">
              Paste Your Link
            </h3>
            <p className="text-gray-600 mt-3">
              Copy and paste any long URL you'd like to shorten.
            </p>
          </div>

          <div>
            <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
              2
            </div>
            <h3 className="text-2xl font-semibold mt-6">
              Generate
            </h3>
            <p className="text-gray-600 mt-3">
              Create a unique or custom short link with a single click.
            </p>
          </div>

          <div>
            <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
              3
            </div>
            <h3 className="text-2xl font-semibold mt-6">
              Share Anywhere
            </h3>
            <p className="text-gray-600 mt-3">
              Share your TinyTrail link and let us handle the redirect.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-600 text-white py-20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold">
            Ready to Shorten Your Links?
          </h2>

          <p className="mt-5 text-lg text-green-100">
            Turn long URLs into clean, memorable links in just a few seconds.
          </p>

         
         <Link href="/shorten">
         
          <button
            
            className="inline-block mt-8 bg-white text-green-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            Get Started
          </button></Link>
        </div>
      </section>
    {/* </main> */}
  
  </>
  )
}

export default about

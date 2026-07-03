"use client"
import React from 'react'
import { useState } from 'react'
import Link from 'next/link'
const shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setgenerated] = useState("")  
    const generate =()=>{
    const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");

const raw = JSON.stringify({
  "url": url,
  "shorturl": shorturl
});

const requestOptions = {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

fetch("http://localhost:3000/api/generate", requestOptions)
  .then((response) => response.json())
 .then((result) => {
    console.log(process.env.NEXT_PUBLIC_HOST);
    setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
    console.log(generated)
    seturl("")
    setshorturl("")
    // setgenerated(true)
  console.log(result);
  alert(result.message);
})
  .catch((error) => console.error(error));
    
    }
    
    return (
        <div>
            <div className="max-w-xl mx-auto mt-20 rounded-2xl border border-gray-200 bg-white p-8 shadow-lg">
                <h1 className="text-3xl font-bold text-center text-gray-900">
                    Shorten Your URL
                </h1>

                <p className="mt-2 text-center text-gray-500">
                    Paste your long URL and choose a custom alias.
                </p>

                <div className="mt-8 flex flex-col gap-5">
                    <input
                        value={url}
                        onChange={e =>{seturl(e.target.value)}}
                        type="url"
                        name="url"
                        placeholder="https://example.com/very-long-url"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                    />

                    <div className="flex items-center overflow-hidden rounded-xl border border-gray-300 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-100">
                        <span className="border-r bg-gray-100 px-4 py-3 text-sm text-gray-500">
                            tinytrails.vercel.app/
                        </span>

                        <input
                            value={shorturl}
                            onChange={e =>{setshorturl(e.target.value)}}
                            type="text"
                            name="shortUrl"
                            placeholder="my-link"
                            className="flex-1 px-4 py-3 outline-none"
                        />
                    </div>

                    <button onClick={generate} className="rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
                        Generate Short URL
                    </button>

                        {generated && <code>
                            <span>your link : </span>
                            <Link target='_blank' href={generated}>{generated}</Link>
                        </code> }
                </div>
            </div>
        </div>
    )
}

export default shorten

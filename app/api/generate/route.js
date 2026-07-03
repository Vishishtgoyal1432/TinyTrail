import clientPromise from "@/lib/mongodb";
import { response } from "express";


export async function POST(request) {
    const body = await request.json()
    const client = await clientPromise
    const db = client.db("tinytrial")
    const collection = db.collection("url")

    // check if short url exists 
    const doc = await collection.findOne({ shorturl: body.shorturl })
    if (doc) {
        return Response.json({sucess:false , error : true , message : "Short URL already exists"})
    }

     const result = await collection.insertOne({
        url: body.url,
        shorturl: body.shorturl,
    })


    return Response.json({sucess:true , error : false , message : "Url generated sucessfully "})
}
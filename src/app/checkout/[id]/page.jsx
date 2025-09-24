import React from "react";

export default async function Checkout({params}) {
    const p = await params;
    const res = await fetch(`https://nextjs-shoppy-mauve.vercel.app/api/service/${p.id}`) 
    const data = await res.json();
    return (
        <div>
            {JSON.stringify(data)}
        </div>
    )
}
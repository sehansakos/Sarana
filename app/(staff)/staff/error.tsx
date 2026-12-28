"use client";
export default function Error({ reset }: { reset: () => void }) { return <main className="wrap desk"><div className="box"><h1>Something went wrong</h1><p className="lead">Nothing was saved. Check your connection and try again.</p><div className="act"><button className="btn dark" onClick={reset}>Try again</button></div></div></main>; }

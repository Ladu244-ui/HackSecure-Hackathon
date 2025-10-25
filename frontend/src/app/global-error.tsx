"use client";

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
    return <div>Something went wrong: {error.message}</div>;
}

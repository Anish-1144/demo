"use client";
import Image from "next/image";
export default function Home() {
  return (<div className="flex flex-col items-center justify-center h-screen">
    <div className="flex">
      <h1 className="text-4xl font-sans"></h1>
      </div>
       <Image src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExdTl5am5hN2NzdXM0dGJycmNyazhmY3p0MHdsaXlxeDNudWVxYjZpOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/wwg1suUiTbCY8H8vIA/giphy.gif" alt="logo" width={500} height={500} />
    </div>
  );
}

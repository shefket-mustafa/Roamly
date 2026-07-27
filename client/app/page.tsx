import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    
    <section className="bg-white w-full flex-1 text-black flex flex-col pt-35 items-center gap-4">


      <h1 className="font-sans text-5xl font-bold">Plan unforgettable trips together.</h1>


      <p className="text-gray-500">
        Discover places, organise your itinerary and make decisions with your
        travel group.
      </p>

      <Link href="/login" className="py-4 px-12 rounded-4xl bg-emerald-700 text-white font-bold hover:bg-emerald-800">Start planning</Link>

      <div className="flex gap-10 mt-20">
        <Image className="rounded-lg" src={"/images/image1.webp"} alt="First Hero Image" width={300} height={200}/>
        <Image className="rounded-lg" src={"/images/image3.jpg"} alt="Third Hero Image" width={300} height={200}/>
        <Image className="rounded-lg" src={"/images/image2.jpg"} alt="Second Hero Image" width={300} height={200}/>
      </div>
      
    </section>

  );
}

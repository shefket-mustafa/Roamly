import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <nav className="flex gap-10 justify-between px-10 py-2">

      <div className="flex justify-center items-center">
        <Image src="/images/icon.png" alt="icon image" width={80} height={80} />
        <p className="text-emerald-800 font-bold text-2xl font-sans">Roamly</p>
      </div>

      {/* <div className="flex justify-center items-center gap-10 text-white">
        <Link href="Home" className=" bg-emerald-700"><span className="px-8 py-5 rounded-2xl">Home</span></Link>
        <Link href="Trips" className="bg-emerald-700"><span className="px-8 py-5 rounded-2xl">Trips</span></Link>
        <Link href="Services" className="bg-emerald-700"><span className="px-8 py-5 rounded-2xl">Services</span></Link>
      </div> */}

      <div className="flex justify-center items-center gap-3 ">
        <Link href="Login" className="bg-emerald-700 hover:bg-emerald-800 py-2 px-6 rounded-4xl text-white">Login</Link>
        <Link href="Sign Up" className="font-bold hover:bg-gray-200 py-2 px-4 rounded-4xl text-black">Sign up</Link>
      </div>
    </nav>
  );
}
 
import Link from "next/link";

export default function Footer() {

    return(
        <div className="flex flex-col bg-gray-200 text-black ">

            <section className="flex gap-10 justify-evenly  py-10">

            <div className="flex flex-col">
                <span className="font-bold ">Roamly</span>
                <Link href="/footer/hotels">Hotels</Link>
                <Link href="/footer/blog">Blog</Link>
                <Link href="/contact">Contact Us</Link>
            </div>

             <div className="flex flex-col">
                <span className="font-bold">Guide</span>
                <Link href="/footer/weather">Weather around the world</Link>
                <Link href="/footer/travel-qa">Travel questions and answers </Link>
                <Link href="/footer/explore">Explore cities and countries</Link>
            </div>

             <div className="flex flex-col">
                <span className="font-bold">Socials</span>
                <Link href="/footer/weather">logo1</Link>
                <Link href="/footer/travel-qa">logo1</Link>
                <Link href="/footer/explore">logo1</Link>
            </div>

            </section>
 
            <div className="flex justify-center items-center border-t border-gray-400 bg-white">Roamly 2026 Limited</div>
        </div>
    )
}
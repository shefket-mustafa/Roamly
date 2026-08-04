import Image from "next/image";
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

             <div className="flex flex-col items-center">
                <span className="font-bold">Socials</span>
                <div className="flex gap-3 ">

                <Link href="https://instagram.com">
                <Image src="/icons/instagramicon.png" alt="img" width={30} height={30}/>

                </Link>
                <Link href="https://github.com/shefket-mustafa">
                <Image src="/icons/githubIcon.png" alt="img" width={30} height={30}/>

                </Link>
                <Link href="https://www.linkedin.com/in/shefket-mustafa-81356a360/">
                <Image src="/icons/linkedinIcon.png" alt="img" width={30} height={30}/>

                </Link>
                </div>
            </div>

            </section>
 
            <div className="flex justify-center items-center border-t border-gray-400 bg-white">Roamly 2026 Limited</div>
        </div>
    )
}
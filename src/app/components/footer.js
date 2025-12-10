import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative text-white">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/assets/hero1.jpg" 
          alt="Footer Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/70" /> {/* Overlay */}
      </div>

      {/* Footer Content */}
      <div className="relative container mx-auto px-6 py-12 grid md:grid-cols-4 sm:grid-cols-2 gap-10 z-10">
        {/* Dummy Logo */}
        <div>
         <Link href="/"><div className="text-4xl font-bold mb-4 text-[#daa520]">Jaigarh Fort</div></Link>
          <p className="text-gray-300 text-sm md:text-base leading-relaxed">
            Explore the mighty walls, underground passages, ancient weaponry, and the world-famous Jaivana Cannon.
A timeless symbol of strength and heritage in the Pink City.
          </p>
        </div>

        {/* Recent Posts */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Recent Posts</h3>
          <div className="space-y-4">
            {/* Blog Item */}
            <Link href="/blog/junagarh-bikaner-fort-and-the-bazaar" className="flex items-center gap-3 group ">
              <div className="w-14 h-14 relative flex-shrink-0 rounded overflow-hidden">
                <Image
                  src="/assets/blog1.jpg"
                  alt="Blog thumbnail"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-gray-300 text-sm group-hover:text-[#daa520] transition leading-snug">
               Junagarh Bikaner Fort and the Bazaar!
              </p>
            </Link>

            <Link href="/blog/5-majestic-forts-in-rajasthan" className="flex items-center gap-3 group ">
              <div className="w-14 h-14 relative flex-shrink-0 rounded overflow-hidden">
                <Image
                  src="/assets/blog2.jpg"
                  alt="Blog thumbnail"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-gray-300 text-sm group-hover:text-[#daa520] transition leading-snug">
            5 Majestic Forts in Rajasthan
              </p>
            </Link>

            <Link href="/blog/things-to-know-before-you-visit-junagarh-fort" className="flex items-center gap-3 group ">
              <div className="w-14 h-14 relative flex-shrink-0 rounded overflow-hidden">
                <Image
                  src="/assets/blog3.jpg"
                  alt="Blog thumbnail"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-gray-300 text-sm group-hover:text-[#daa520] transition leading-snug">
                Things to know before you visit Junagarh Fort
              </p>
            </Link>

         
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-3 text-gray-300">
            <li><Link href="/" className="hover:text-[#daa520] transition">Home</Link></li>
            <li><Link href="/about-jaigarhfort" className="hover:text-[#daa520] transition">About Us</Link></li>
            <li><Link href="/jaigarh-fort-images" className="hover:text-[#daa520] transition">Images</Link></li>
            <li><Link href="/jaipur-tourist-places" className="hover:text-[#daa520] transition">Near By Places</Link></li>
            <li><Link href="/getting-there" className="hover:text-[#daa520] transition">Getting There</Link></li>
            <li><Link href="/blog" className="hover:text-[#daa520] transition">Blog</Link></li>
            <li><Link href="/location" className="hover:text-[#daa520] transition">Location</Link></li>
          </ul>
        </div>

        {/* Map */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Map</h3>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14222.142028468772!2d75.844792!3d26.981605!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db1b1b15f49c7%3A0xbc19c49ec4a15381!2sJaigarh%20Fort!5e0!3m2!1sen!2sus!4v1763963060337!5m2!1sen!2sus" 
           
            referrerPolicy="no-referrer-when-downgrade"
            width="100%"
            height="200"
            allowFullScreen=""
            loading="lazy"
            className="rounded-lg border-0"
          ></iframe>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="relative border-t border-gray-600/40 text-center py-4 text-sm text-gray-400 z-10">
        © {new Date().getFullYear()} All Rights Reserved | Built by{" "}
        <Link href="https://www.proactivedigital.in/" target="_blank"   rel="noopener noreferrer" className="text-blue-400 hover:text-cyan-600">Proactive</Link> |{" "}
        {/* <Link href="/disclaimer" className="text-blue-400 hover:text-cyan-600">Disclaimer</Link> */}
      </div>
    </footer>
  );
}

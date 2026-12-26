import Link from 'next/link';

export function Footer() {
  return <footer className="site-footer"><div className="site-footer__inner"><div className="site-footer__grid">
    <div><h3>HU&apos;U Beach Front</h3><p>A modern tropical sanctuary on Gili Trawangan. Hotel information, rates, and contact details are being finalized by the hotel team.</p></div>
    <div>
      <h4>Explore</h4>
      <Link href="/">Home</Link>
      <Link href="/about-us">About Us</Link>
      <Link href="/rooms">Rooms</Link>
      <Link href="/dining">Restaurants</Link>
      <Link href="/facilities">Facilities</Link>
      <Link href="/gallery">Gallery</Link>
      <Link href="/location">Location &amp; Access</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/guest-review">Guest Review</Link>
    </div>
    <div><h4>Contact &amp; Location</h4><a href="tel:+6281958248919">+62 819-5824-8919</a><a href="mailto:reservation@hbfgilit.com">reservation@hbfgilit.com</a><Link href="/contact">Contact the hotel</Link></div>
  </div><div className="site-footer__bottom"><span>© 2026 HU&apos;U Beach Front Hotel. Information subject to confirmation.</span><span>Privacy Policy · Terms &amp; Conditions</span></div></div></footer>;
}

import Image from 'next/image'

export default function Home() {
  return (
    <div>
      <header className="relative h-screen flex items-center justify-center text-center text-white">
        <Image src="/images/hero.jpg" alt="Nofesh Lagos" layout="fill" objectFit="cover" className="z-0" />
        <div className="absolute inset-0 bg-black bg-opacity-50 z-10"></div>
        <div className="z-20">
          <h1 className="text-5xl font-bold">Nofesh Lagos</h1>
          <p className="mt-4 text-xl">Your Premium Home Experience</p>
          <p className="mt-2 text-lg">✨ Pre-launch offer: 15% OFF all bookings ✨</p>
        </div>
      </header>

      <section className="py-16 px-8 text-center">
        <h2 className="text-3xl font-semibold mb-6">Why Stay With Us?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold">Complimentary Dining</h3>
            <p>Dinner on your first night, breakfast on your last morning.</p>
          </div>
          <div>
            <h3 className="font-bold">Signature Touch</h3>
            <p>Branded Nofesh handwash soaps, full amenities, and a mini-library in every room.</p>
          </div>
          <div>
            <h3 className="font-bold">Extra Services</h3>
            <p>Chauffeur & car rentals via our trusted partners.</p>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-gray-100 text-center">
        <h2 className="text-3xl font-semibold mb-6">Apartments</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <Image src="/images/studio.jpg" alt="Studio Apartment" width={400} height={250} className="rounded-lg"/>
            <h3 className="mt-4 font-bold">Studio Apartment</h3>
          </div>
          <div>
            <Image src="/images/onebed.jpg" alt="One-Bedroom Apartment" width={400} height={250} className="rounded-lg"/>
            <h3 className="mt-4 font-bold">One-Bedroom Apartment</h3>
          </div>
          <div>
            <Image src="/images/duplex.jpg" alt="Duplex" width={400} height={250} className="rounded-lg"/>
            <h3 className="mt-4 font-bold">Duplex</h3>
          </div>
          <div>
            <Image src="/images/coming-soon.jpg" alt="Coming Soon" width={400} height={250} className="rounded-lg"/>
            <h3 className="mt-4 font-bold">More Apartments</h3>
          </div>
        </div>
      </section>

      <section className="py-16 px-8 text-center">
        <h2 className="text-3xl font-semibold mb-6">Special Offers</h2>
        <p>📚 Referral rewards + 10% off for returning customers (more than one night stay).</p>
      </section>

      <footer className="py-8 bg-black text-white text-center">
        <p>© 2025 Nofesh Lagos. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

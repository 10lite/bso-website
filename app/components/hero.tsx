export default function Hero() {
  return (
    <section className="flex flex-col text-center">
      <h1 className="mt-[30%] mb-8 text-[5rem] leading-24 uppercase"><span className="text-[#F1B850]">More</span> than <br /> an orchestra.</h1>
      <h3 className="text-[1.75rem] leading-10 letter-spacing-8">Discover the passion, dedication, and community <br /> that defines the Blue Symphony Orchestra.</h3>
      <nav className="mt-40 mb-16 space-x-24">
        <button className="py-4 w-[10rem] bg-[#F1B850] hover:bg-amber-500 text-black text-lg rounded-lg">
          Learn More
        </button>
        <button className="py-4 w-[10rem] bg-[#2741AF] hover:bg-blue-9900 text-lg rounded-lg">
          Join Us
        </button>
      </nav>
    </section>
  )
}
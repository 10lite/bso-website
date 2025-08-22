export default function HomeGallery() {
  return (
    <section className="flex flex-col items-center space-y-20 h-[92vh] min-w-screen bg-[#060520]">
      {/* To Implement: Carousel Functionality */}
      <div className="relative w-full pt-16 flex justify-around space-x-8 overflow-hidden"> 
       <div className="w-[1280px] h-[720px] bg-amber-50"></div>
       <div className="w-[1280px] h-[720px] bg-amber-50"></div>
       <div className="w-[1280px] h-[720px] bg-amber-50"></div>
      </div>
      <a href="/gallery" className="uppercase text-2xl">View Full Gallery</a>
    </section>
  )
}
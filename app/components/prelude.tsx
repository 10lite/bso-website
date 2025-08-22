export default function HomeGallery() {
  return (
    <section className="flex justify-left space-x-8 h-[92vh] min-w-screen bg-amber-50 text-black">
      <h2 className="text-5xl font-bold">Prelude</h2> 
      <div className="flex-row space-x-8 w-full mx-[20%]">
        <div className="w-[1280px] h-[720px] bg-amber-50"></div>
      </div>
      <a href="/gallery" className="uppercase text-2xl">Read More</a>
    </section>
  )
}
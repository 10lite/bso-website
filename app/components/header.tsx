export default function Header() {
  return (
    <nav className="sticky top-0 z-10 py-12 pr-24 pl-12 flex justify-between items-center w-full bg-black shadow-md text-white">
      {/* Insert Logo Here */}
      <a className="text-3xl" href="#" aria-label="Blue Symphony Orchestra"> 
        Blue Symphony Orchestra
      </a>
      <div className="flex space-x-16 text-xl">
        <a href="#">Projects</a>
        <a href="#">About Us</a>
        <a href="#">Gallery</a>
        <a href="#">Join Us</a>
      </div>
    </nav>
  )
}
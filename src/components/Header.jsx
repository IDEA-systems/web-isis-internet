export default function Header() {
  return (
    <header className="sticky top-0 bg-white border-b-4 z-1">
      <nav className="w-full lg:w-[80vw] mx-auto flex items-center justify-between px-5 lg:px-10 py-8">
        <section>
          <a href="#" className="font-bold lg:text-4xl text-2xl family-unbounded">
            <span className="text-green-500">I</span><span className="text-blue-500">S</span><span className="text-red-500">I</span><span className="text-yellow-400">S</span> <span className="text-neutral-950">INTERNET</span>
          </a>
        </section>
        <section className="flex items-center justify-end gap-5">
          {/* <a href="#plans" className="font-bold hover:text-red-500 hover:underline transition-all duration-200">
            COBERTURA
          </a>
          <a href="#plans" className="font-bold hover:text-red-500 hover:underline transition-all duration-200">
            NOSOTROS
          </a>
          <a href="#plans" className="font-bold hover:text-red-500 hover:underline transition-all duration-200">
            CONTACTO
          </a> */}
          <a href="tel:9371659727" className="font-bold hover:text-red-500 hover:underline transition-all duration-200">
            +52 1 937 165 9727
          </a>
        </section>
      </nav>
    </header>
  )
}
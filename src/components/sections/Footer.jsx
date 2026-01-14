export default function Footer() {
  return (
    <footer className="bg-neutral-900/90 px-16 pt-24 pb-10">
      {/* TOP */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 border-b border-white/10 pb-20">

        {/* LEFT */}
        <div>
          <div className="mb-6 text-3xl font-bold">∞</div>

          <p className="text-gray-400 max-w-sm leading-relaxed">
            A good design is not only aesthetically pleasing, but also
            functional. It should be able to solve the problem
          </p>
        </div>

        {/* RIGHT */}
        <div>
          <h4 className="text-lg font-semibold mb-6">Sections</h4>

          <div className="grid grid-cols-3 gap-12 text-gray-400">
            <ul className="space-y-4">
              <li>Home</li>
              <li>Section One</li>
              <li>Section Two</li>
              <li>Section Tree</li>
            </ul>

            <ul className="space-y-4">
              <li>Home</li>
              <li>Section One</li>
              <li>Section Two</li>
              <li>Section Tree</li>
            </ul>

            <ul className="space-y-4">
              <li>Home</li>
              <li>Section One</li>
              <li>Section Two</li>
              <li>Section Tree</li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="flex flex-col md:flex-row items-center justify-between mt-10 text-gray-500 text-sm">

     

        <div className="flex items-center gap-4 mt-6 md:mt-0">
          <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center">
            T
          </div>
          <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center">
            in
          </div>
          <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center">
            #
          </div>
        </div>
      </div>
    </footer>
  )
}

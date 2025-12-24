import React from "react";

const Page = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-200">
      <header className="w-full px-8 py-4 flex items-center justify-between sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="text-2xl font-bold text-gray-900">
          Adiyaballs🤑<span className="text-orange-500">.</span>
        </div>
      </header>

      <div className="relative flex-1 w-full overflow-hidden flex items-center justify-center">
        <iframe
          src="https://www.youtube.com/embed/tL79NKxauOk?autoplay=1&mute=1&loop=1&playlist=tL79NKxauOk&controls=0&modestbranding=1"
          title="annoying dog background"
          className="absolute inset-0 w-full h-full scale-[3] md:scale-[3.2] lg:scale-[3.6] pointer-events-none"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 flex flex-col items-center justify-center text-center gap-6 p-10 max-w-2xl">
          <h1
            className="text-2xl font-bold bg-clip-text text-transparent
            bg-linear-to-r from-orange-500 to-pink-500"
          >
            hi Adiyabal。
          </h1>

          <p className="text-white text-base md:text-1xl leading-relaxed">
            I’m not cracked at everything yet but I actually try. I mess around
            with code designs and random ideas until something works. I learn
            better by doing not by just reading or being told what to do.
            Sometimes stuff breaks sometimes it works but either way I get
            better. My skills rn aren’t perfect but they’re real and they’re
            improving.
          </p>
          <br></br>
          <h1 className="text-cyan-300 text-2xl">
            do not expect it to be good!
          </h1>
          <h1 className="text-black">你好，如果你在這裡的話</h1>
          <h1>
            {" "}
<p className="text-2xl text-amber-300">what i use usually</p>
<div className="flex justify-center items-center gap-4 mt-6">

  <button className="pixel-btn flex items-center gap-2 border-1 rounded border-amber-400 bg-black text-white p-2 px-6">
    <img src="https://www.ravedigital.agency/wp-content/uploads/2015/06/html5.webp" alt="HTML Logo" className="h-6 w-6 object-contain"/>
    HTML
  </button>

  <button className="pixel-btn flex items-center gap-2 border-1 rounded border-amber-400 bg-black text-white p-2 px-6">
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV9uzErWz9EXqZDxZ5lP9aYpMz8eK6rr5X3w&s" alt="JS Logo" className="h-6 w-6 object-contain"/>
    JS
  </button>

  <button className="pixel-btn flex items-center gap-2 border-1 rounded border-amber-400 bg-black text-white p-2 px-6">
    <img src="https://files.raycast.com/mbor6bxq93gsd5dsmvrhmn31p62l" alt="Tailwind Logo" className="h-6 w-6 object-contain"/>
    Tailwind
  </button>

</div>

          </h1>
        </div>
      </div>

      <footer className="bg-gray-900 text-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold">Adiyaballs bomboclat</h2>
          <p className="mt-2 text-gray-400">mango didiblud bahbe👍🏼👍🏼</p>
        </div>
      </footer>
    </div>
  );
};

export default Page;

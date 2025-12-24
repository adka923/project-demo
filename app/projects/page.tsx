import React from "react";

const Page = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-700 h-5">
      
     
      <header className="w-full px-8 py-4 flex items-center justify-between sticky top-0 z-50 bg-gray-900 backdrop-blur-md border-b border-gray-900 shadow-sm">
        <div className="text-2xl font-bold text-white">
          Adiyaballs🤑<span className="text-orange-500">.</span>
        </div>
      </header>


      <div className="relative w-full h-screen overflow-hidden">
        <iframe
          src="https://www.youtube.com/embed/6_hl8AB7Uf0?autoplay=1&mute=1&loop=1&playlist=6_hl8AB7Uf0&controls=0&modestbranding=1"
          title="hero background video"
          className="absolute top-1/2 left-1/2 w-[177.78vh] h-screen -translate-x-1/2 -translate-y-1/2 min-w-full min-h-full pointer-events-none"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        />

       
        <div className="absolute inset-0 bg-black/60"></div>

      
        <div className="relative z-10 flex h-full items-center justify-center text-white text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold">
            no projects currently 
          </h1>
        </div>
      </div>

     
      <footer className="bg-gray-900 text-white py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold">Adiyaballs portfollio</h2>
          <p className="mt-2 text-gray-400">
            mango didiblud bahbe👍🏼👍🏼
          </p>
        </div>
      </footer>

    </div>
  );
};

export default Page;

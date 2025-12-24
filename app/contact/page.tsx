import React from "react";

const Page = () => {
  return (
    <div className="flex flex-col bg-gray-200 min-h-screen">

      
      <header className="bg-gray-200 w-full px-8 py-4 flex items-center justify-between sticky top-0 z-50 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="text-2xl font-bold text-gray-900">
          Adiyaballs🤑<span className="text-orange-500">.</span>
        </div>
      </header>

      <div className="relative flex-1 w-full flex flex-col items-center justify-center p-10 gap-6 overflow-hidden">

       
        <iframe
          src="https://www.youtube.com/embed/9J62hGda9BQ?autoplay=1&mute=1&loop=1&playlist=9J62hGda9BQ&controls=0&modestbranding=1"
          title="Nyan Cat background"
          className="absolute inset-0 w-full h-full scale-[3] md:scale-[3.2] lg:scale-[3.6] pointer-events-none"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>

       
        <div className="absolute inset-0 bg-black/50"></div>

        
        <div className="relative z-10 flex flex-col items-center gap-6 text-center">
          <h1
            className="text-2xl font-bold bg-clip-text text-transparent
            bg-linear-to-r from-orange-500 to-pink-500 text-center"
          >
            hi Adiyabal。
          </h1>

         <img
  className="rounded-4xl h-40" 
  src="https://i.ytimg.com/vi/pcV71tiV77o/oar2.jpg?sqp=-oaymwEiCJwEENAFSFqQAgHyq4qpAxEIARUAAAAAJQAAyEI9AICiQw==&rs=AOn4CLBtxRpzXMOaKKDW-A9S_TDXNN4e-Q"
  alt="profile"
/>


          <div className="text-cyan-500 text-2xl">oh ur here to contact me?</div>
          <div className="text-white text-2xl">well here +976 94145876</div>
       
        </div>
      </div>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-10 absolute bottom-0 right-0 left-0">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h2 className="text-2xl font-bold">Adiyaballs bomboclat</h2>
              <p className="mt-2 text-gray-400">mango didiblud bahbe👍🏼👍🏼</p>
            </div>
            <div className="flex space-x-6"></div>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Page;

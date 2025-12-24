import Link from "next/link";

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen bg-neutral-900">

    
      <header className="h-20 w-full px-8 py-4 flex items-center justify-between sticky top-0 z-50 bg-gray-700 backdrop-blur-md border-b border-gray-700 shadow-sm">
        <div className="text-2xl font-bold text-gray-">
          Adiyaballs🤑<span className="text-orange-500">.</span>
        </div>

        <nav className="flex gap-6">
          <Link className="text-white hover:text-orange-500" href="/about">
            about
          </Link>
          <Link className="text-white hover:text-orange-500" href="/projects">
            projects
          </Link>
        </nav>
      </header>

      <div className="relative flex-1 w-full overflow-hidden">

        
        <iframe
          src="https://www.youtube.com/embed/vRHnugk5Cuc?autoplay=1&mute=1&loop=1&playlist=vRHnugk5Cuc&controls=0&modestbranding=1"
          title="background video"
          className="absolute inset-0 w-full h-full scale-125 pointer-events-none"
          frameBorder="0"
          allow="autoplay; encrypted-media"
        />

        
        <div className="absolute inset-0 bg-black/60"></div>

        
        <div className="relative z-10 flex h-full flex-col items-center text-white text-center px-6 gap-6 justify-center pt-50">
          <h1 className="text-4xl md:text-6xl font-bold">
            Adiyabal Portfolio
          </h1>
          <p className="text-gray-300 md:text-lg">
            check these buttons out mate😎😎
          </p>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-lg bg-orange-500 text-white border border-orange-600 hover:bg-orange-600 hover:border-orange-700 shadow-lg transition-all"
          >
            contact me
          </Link>
          <br></br>
         
        </div>
      </div>
      

      
      <footer className="bg-gray-900 text-white py-6 h-30">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold">Adiyaballs portfollio</h2>
            <p className="mt-1 text-gray-400">niche bahbe👍🏼👍🏼</p>
          </div>

          <div className="flex space-x-6">
            <Link href="https://tiktok.com" className="text-gray-400 hover:text-white">
              Tiktok 
            </Link>
            <Link href="https://reddit.com" className="text-gray-400 hover:text-white">
              Reddit
            </Link>
            <Link href="https://facebook.com" className="text-gray-400 hover:text-white">
              Facebook
            </Link>
          </div>
        </div>
      </footer>

    </div>
  );
};

export default Home;

import { useState, useEffect } from 'react';
import { Video, ScanLine, Download, Play, Sparkles, Check, Quote, Zap, Info } from 'lucide-react';

const Landing = () => {
  const [activeStep, setActiveStep] = useState(1);

  const activateStep = (stepNumber) => {
    setActiveStep(stepNumber);
    
    // Update card positions
    const cards = [
      { id: 'card-1', transform: 'translateY(24px) scale(0.9)', zIndex: 10, opacity: 0.4 },
      { id: 'card-2', transform: 'translateY(12px) scale(0.95)', zIndex: 20, opacity: 0.6 },
      { id: 'card-3', transform: 'translateY(0px) scale(1)', zIndex: 30, opacity: 1 }
    ];
    
    // Rotate cards based on active step
    const rotatedCards = [...cards];
    for (let i = 0; i < stepNumber - 1; i++) {
      rotatedCards.push(rotatedCards.shift());
    }
    
    rotatedCards.forEach((card, index) => {
      const element = document.getElementById(card.id);
      if (element) {
        element.style.transform = cards[index].transform;
        element.style.zIndex = cards[index].zIndex;
        element.style.opacity = cards[index].opacity;
      }
    });
  };

  return (
    <div className="bg-[#050505] text-white font-sans antialiased overflow-x-hidden selection:bg-orange-500/30 flex flex-col min-h-screen">
      
      {/* Main Background Image with Overlay */}
      <div className="fixed z-0 top-0 right-0 bottom-0 left-0">
        <img 
          src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/2b5079f4-4ddd-433b-a936-fc8f7dea9df0_3840w.webp" 
          alt="Landscape" 
          className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/90 via-[#050505]/60 to-[#050505]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-900/10 via-[#050505]/0 to-[#050505]/0"></div>
      </div>

      {/* Vertical Grid Lines with Falling Beams */}
      <div className="fixed inset-0 z-0 pointer-events-none flex w-full max-w-7xl mx-auto border-r border-white/5 opacity-60">
        
        {/* Col 1 */}
        <div className="flex-1 border-l border-white/5 h-full relative overflow-hidden">
          <span className="absolute bottom-8 left-4 text-white/10 text-xs font-mono">01</span>
        </div>
        
        {/* Col 2 (Beam 1) */}
        <div className="flex-1 border-l border-white/5 h-full relative overflow-hidden">
          <div className="absolute top-0 -left-[1px] w-[1px] h-64 bg-gradient-to-b from-transparent via-orange-500/60 to-transparent animate-beam-1"></div>
          <span className="absolute bottom-8 left-4 text-white/10 text-xs font-mono">02</span>
        </div>
        
        {/* Col 3 (Middle - Beam 2) */}
        <div className="flex-1 border-l border-white/5 h-full flex justify-center relative overflow-hidden">
          <div className="absolute top-0 -left-[1px] w-[1px] h-96 bg-gradient-to-b from-transparent via-orange-500/80 to-transparent animate-beam-2"></div>
          
          <div className="h-full border-r border-dashed border-orange-500/20 w-px"></div>
          <div className="absolute bottom-[30%] translate-y-1/2 text-orange-500/80 rotate-90">
            <Play className="w-4 h-4 fill-current" />
          </div>
          <span className="absolute bottom-8 text-orange-500/30 text-xs font-mono">03</span>
        </div>
        
        {/* Col 4 (Beam 3) */}
        <div className="flex-1 border-l border-white/5 h-full relative overflow-hidden">
          <div className="absolute top-0 -left-[1px] w-[1px] h-48 bg-gradient-to-b from-transparent via-orange-500/60 to-transparent animate-beam-3"></div>
          <span className="absolute bottom-8 left-4 text-white/10 text-xs font-mono">04</span>
        </div>
        
        {/* Col 5 */}
        <div className="flex-1 border-l border-white/5 h-full relative overflow-hidden">
          <span className="absolute bottom-8 left-4 text-white/10 text-xs font-mono">05</span>
        </div>
      </div>

      {/* Content Wrapper */}
      <div className="flex-1 flex flex-col w-full max-w-7xl mr-auto ml-auto relative">

        {/* Navbar */}
        <nav className="flex justify-between items-center py-8 px-6 md:px-10">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="flex bg-gradient-to-tr from-orange-500 to-amber-500 w-8 h-8 rounded-full items-center justify-center" style={{ position: 'relative', '--border-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0))', '--border-radius-before': '9999px' }}>
              <div className="w-2.5 h-2.5 bg-black rounded-full" style={{ position: 'relative', '--border-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.4), rgba(255, 255, 255, 0))', '--border-radius-before': '9999px' }}></div>
            </div>
            <span className="text-lg font-semibold tracking-tight text-white">Lumina</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-xs font-medium tracking-widest uppercase hover:text-white transition-colors text-neutral-400">Workflow</a>
            <a href="#" className="text-xs font-medium tracking-widest uppercase hover:text-white transition-colors text-neutral-400">Resources</a>
            <a href="#" className="text-xs font-medium tracking-widest uppercase hover:text-white transition-colors text-neutral-400">Pricing</a>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="text-sm font-medium hover:text-white transition-colors text-neutral-400">Log In</a>
            <button type="button" className="button-custom scale-95">
              <div className="points_wrapper">
                <i className="point"></i><i className="point"></i><i className="point"></i><i className="point"></i>
              </div>
              <span className="inner">
                Get Access
              </span>
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 pt-24 pb-10 gap-x-4 gap-y-4 items-center">

          {/* Left: Title & Description */}
          <div className="col-span-1 lg:col-span-6 pl-6 md:pl-10 pt-10 lg:pt-0 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-orange-500 mb-8">
              <span className="flex h-2 w-2 rounded-full bg-orange-500"></span>
              <span className="text-xs font-bold tracking-widest uppercase text-orange-500/80">Creative Suite 2.0</span>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl leading-[0.9] tracking-tighter text-white font-medium mb-6">
              Craft Visual
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-200 to-neutral-500"> Stories.</span>
            </h1>

            <p className="leading-relaxed text-lg font-medium text-white/60 max-w-lg">
              Transforms raw footage into cinematic masterpieces instantly. Lumina's AI adapts to your unique style, automating the tedious so you can focus on the story.
            </p>

            <div className="mt-10 flex flex-wrap gap-6 items-center">
              <a href="#" className="group isolate inline-flex cursor-pointer overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_50px_10px_rgba(249,115,22,0.45)] bg-gradient-to-b from-white/20 via-white/0 to-white/5 rounded-full relative shadow-[0_0_25px_rgba(249,115,22,0.3),0_8px_40px_rgba(249,115,22,0.15)]">

                {/* Rotating Border Beam (The Aura) */}
                <div className="absolute inset-0 overflow-hidden rounded-full">
                  <div className="absolute inset-[-100%] w-[300%] h-[300%] left-[-100%] top-[-100%] animate-[spin_3s_linear_infinite]" style={{ background: 'conic-gradient(from 0deg, transparent 0deg, transparent 80deg, rgba(253,186,116,0.8) 180deg, transparent 280deg, transparent 360deg)' }}>
                  </div>
                </div>

                {/* Background Mask */}
                <div className="absolute inset-[1px] rounded-full backdrop-blur-xl z-0 bg-neutral-950/90"></div>

                {/* Content Container */}
                <div className="z-10 flex gap-3 sm:w-auto overflow-hidden text-sm font-medium text-white w-full rounded-full pt-3 pr-5 pb-3 pl-4 relative items-center">

                  {/* Icon Circle */}
                  <div className="relative z-20 w-7 h-7 rounded-full bg-gradient-to-b from-orange-400 to-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/30 ring-1 ring-white/20 group-hover:scale-110 transition-transform duration-300">
                    <Sparkles className="w-3.5 h-3.5 text-white fill-white" />
                  </div>

                  {/* Text */}
                  <span className="whitespace-nowrap relative z-10 font-medium tracking-tight text-base text-white/95 group-hover:text-white transition-colors">
                    Start Creating
                  </span>

                  {/* Arrow Icon */}
                  <span className="inline-flex items-center justify-center z-10 bg-white/10 w-6 h-6 rounded-full ml-1 relative group-hover:translate-x-0.5 transition-transform text-white/80 group-hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                  </span>
                </div>
              </a>
              <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                <Check className="w-3.5 h-3.5 text-orange-500" />
                <span>No credit card required</span>
              </div>
            </div>
          </div>

          {/* Right: Preview & Steps */}
          <div className="col-span-1 lg:col-span-6 md:pr-10 flex flex-col lg:pt-20 h-full pt-10 pr-6 items-end justify-center">

            {/* Stacked Cards Preview */}
            <div className="relative mb-12 mr-4 w-64 md:w-72 aspect-video group perspective-1000">

              {/* Decorative blurry glow behind */}
              <div className="absolute -inset-8 bg-orange-500/20 blur-3xl -z-10 opacity-50 group-hover:opacity-70 transition-opacity duration-700"></div>

              {/* Card Stack Container */}
              <div className="relative w-full h-full">

                {/* Card 3 (Bottom) */}
                <div id="card-3" className="card-stack-item absolute inset-0 rounded-lg overflow-hidden border border-white/10 shadow-2xl origin-bottom bg-neutral-900" style={{ transform: 'translateY(24px) scale(0.9)', zIndex: 10, opacity: 0.4 }}>
                  <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c3337c33-82ae-4ad6-9c83-f9f1a5bdc53c_800w.webp" className="w-full h-full object-cover opacity-60" alt="Export" />
                  <div className="absolute inset-0 bg-black/40"></div>
                  <div className="absolute top-3 right-3 px-2 py-1 bg-orange-500 text-black text-[10px] font-bold rounded uppercase">4K Ready</div>
                </div>

                {/* Card 2 (Middle) */}
                <div id="card-2" className="card-stack-item absolute inset-0 rounded-lg overflow-hidden border border-white/10 shadow-2xl origin-bottom bg-neutral-900" style={{ transform: 'translateY(12px) scale(0.95)', zIndex: 20, opacity: 0.6 }}>
                  <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/6e8af32c-e155-4b33-9e0a-eb91a91debbe_800w.webp" className="w-full h-full object-cover opacity-70" alt="AI Processing" />
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-[10px] font-mono text-white/80">Scanning...</span>
                  </div>
                </div>

                {/* Card 1 (Top - Active) */}
                <div id="card-1" className="card-stack-item absolute inset-0 rounded-lg overflow-hidden border border-white/10 shadow-2xl origin-bottom bg-neutral-900" style={{ transform: 'translateY(0px) scale(1)', zIndex: 30, opacity: 1 }}>
                  <img src="https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/2b5079f4-4ddd-433b-a936-fc8f7dea9df0_800w.webp" className="w-full h-full object-cover opacity-90" alt="Import" />
                  <div className="flex absolute top-0 right-0 bottom-0 left-0 items-center justify-center">
                    <div className="flex transition-transform hover:scale-110 bg-gradient-to-br from-white/10 via-white/0 to-white/10 w-12 h-12 rounded-full shadow-2xl backdrop-blur-md items-center justify-center border border-white/20">
                      <Play className="w-4 h-4 fill-white text-white ml-1" />
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Interactive Steps */}
            <div className="flex flex-col gap-3 w-full max-w-xs mr-0 lg:mr-8">

              {/* Step 1 */}
              <div
                onClick={() => activateStep(1)}
                className={`step-item flex cursor-pointer transition-all duration-300 rounded-lg pt-2 pr-2 pb-2 pl-2 shadow-xl backdrop-blur-md translate-x-[-10px] gap-x-4 gap-y-4 items-center ${activeStep === 1 ? 'bg-white/5' : 'hover:bg-white/5'}`}
                id="step-1"
                style={{ position: 'relative', '--border-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0))', '--border-radius-before': '8px' }}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold shadow-lg transition-colors duration-300 ${activeStep === 1 ? 'bg-orange-500 text-black shadow-orange-500/20' : 'bg-transparent text-neutral-500'}`}>01</div>
                <span className={`text-sm font-medium transition-colors duration-300 ${activeStep === 1 ? 'text-white' : 'text-neutral-400'}`}>Import Footage</span>
                <Video className={`w-3 h-3 ml-auto transition-all duration-300 ${activeStep === 1 ? 'text-orange-500 opacity-100' : 'text-neutral-600 opacity-0'}`} />
              </div>

              {/* Step 2 */}
              <div
                onClick={() => activateStep(2)}
                className={`step-item flex gap-4 transition-all duration-300 cursor-pointer group rounded-lg pt-2 pr-2 pb-2 pl-2 gap-x-4 gap-y-4 items-center ${activeStep === 2 ? 'bg-white/5' : 'hover:bg-white/5'}`}
                id="step-2"
                style={{ position: 'relative', '--border-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0))', '--border-radius-before': '8px' }}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors duration-300 ${activeStep === 2 ? 'bg-orange-500 text-black shadow-lg shadow-orange-500/20' : 'bg-transparent text-neutral-500 group-hover:text-orange-400'}`}>02</div>
                <span className={`text-sm font-medium transition-colors duration-300 ${activeStep === 2 ? 'text-white' : 'text-neutral-400 group-hover:text-white'}`}>AI Scene Detect</span>
                <ScanLine className={`w-3 h-3 ml-auto transition-all duration-300 ${activeStep === 2 ? 'opacity-100 text-white' : 'opacity-0 group-hover:opacity-100 group-hover:text-white text-neutral-600'}`} />
              </div>

              {/* Step 3 */}
              <div
                onClick={() => activateStep(3)}
                className={`step-item flex transition-all duration-300 cursor-pointer group rounded-lg pt-2 pr-2 pb-2 pl-2 gap-x-4 gap-y-4 items-center ${activeStep === 3 ? 'bg-white/5' : 'hover:bg-white/5'}`}
                id="step-3"
                style={{ position: 'relative', '--border-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0))', '--border-radius-before': '8px' }}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors duration-300 ${activeStep === 3 ? 'bg-orange-500 text-black shadow-lg shadow-orange-500/20' : 'bg-transparent text-neutral-500 group-hover:text-orange-400'}`}>03</div>
                <span className={`text-sm font-medium transition-colors duration-300 ${activeStep === 3 ? 'text-white' : 'text-neutral-400 group-hover:text-white'}`}>Export 4K</span>
                <Download className={`w-3 h-3 ml-auto transition-all duration-300 ${activeStep === 3 ? 'opacity-100 text-white' : 'opacity-0 group-hover:opacity-100 group-hover:text-white text-neutral-600'}`} />
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Area with Orange Card */}
        <div className="md:px-10 mt-32 pt-4 pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">

            {/* Restored Orange Card */}
            <div className="col-span-1 lg:col-span-4 relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="flex flex-col min-h-[180px] transition-transform hover:-translate-y-1 duration-300 text-black bg-gradient-to-b from-orange-400 to-orange-600 rounded-xl pt-8 pr-8 pb-8 pl-8 relative shadow-2xl justify-between" style={{ position: 'relative', '--border-gradient': 'linear-gradient(180deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0))', '--border-radius-before': '12px' }}>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex -space-x-2">
                    <img className="w-8 h-8 rounded-full border-2 border-orange-400" src="https://i.pravatar.cc/100?img=12" alt="User" />
                    <img className="w-8 h-8 rounded-full border-2 border-orange-400" src="https://i.pravatar.cc/100?img=32" alt="User" />
                    <div className="w-8 h-8 rounded-full border-2 border-orange-400 bg-black text-white flex items-center justify-center text-[10px] font-bold">+2k</div>
                  </div>
                  <Quote className="w-5 h-5 text-black/40 fill-black/20" />
                </div>
                <div className="">
                  <p className="text-lg font-semibold leading-snug tracking-tight max-w-[80%]">
                    "Lumina changed my entire workflow."
                  </p>
                  <div className="mt-4 pt-4 border-t border-black/10 flex items-center gap-2 text-xs font-medium uppercase tracking-wide opacity-70">
                    <span>Verified Creator</span>
                    <span className="w-1 h-1 bg-black rounded-full"></span>
                    <span>5.0 Rating</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block col-span-2"></div>

            {/* Bottom Right Text */}
            <div className="col-span-1 lg:col-span-6 flex flex-col justify-end text-right lg:text-left">
              <div className="flex items-center gap-2 lg:justify-start justify-end mb-3 text-orange-400 text-xs font-medium uppercase tracking-wider">
                <Sparkles className="w-3 h-3" />
                <span>Version 2.0 Available</span>
              </div>
              <h2 className="text-4xl lg:text-5xl font-normal tracking-tighter text-white">
                Next generation
                <span className="text-white/60"> creative suite.</span>
              </h2>
            </div>

          </div>
        </div>

      </div>

      {/* About Us Section */}
      <div className="z-10 flex flex-col md:px-10 lg:py-32 w-full max-w-7xl border-white/5 border-t mr-auto ml-auto pt-24 pr-6 pb-24 pl-6 relative">

        {/* Badge */}
        <div className="flex justify-start mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-orange-400 text-sm font-medium tracking-wide uppercase hover:bg-white/10 transition-colors cursor-default">
            <Info className="w-[16px] h-[16px]" />
            <span className="">About Us</span>
          </div>
        </div>

        {/* Main Headline / Text Block */}
        <div className="relative">
          {/* Subtle background glow behind text */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[80%] bg-orange-500/10 blur-[120px] -z-10 rounded-full pointer-events-none"></div>

          <h3 className="leading-[1.05] md:text-6xl lg:text-7xl text-5xl font-medium text-white/40 tracking-tight max-w-6xl">
            <span className="text-white">We are a creative intelligence engine</span>
            dedicated to transforming how the world
            <span className="text-white"> visualizes stories.</span>
            With a team of researchers, engineers, and artists, we build tools that empower
            <span className="text-white"> ambitious creators</span>
            {' '}to design, animate, and ship cinematic experiences at the speed of thought.
          </h3>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-8 mt-24 pt-12 border-t border-white/5">

          {/* Stat 1 */}
          <div className="flex flex-col gap-2">
            <div className="md:text-7xl lg:text-8xl leading-none text-6xl font-light text-white tracking-tighter">
              $500M
            </div>
            <div className="text-xl font-medium pl-1 text-neutral-500">
              Creator Revenue
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex flex-col gap-2">
            <div className="md:text-7xl lg:text-8xl leading-none text-6xl font-light text-white tracking-tighter">
              99%
            </div>
            <div className="text-xl font-medium pl-1 text-neutral-500">
              Client Satisfaction
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex flex-col gap-2">
            <div className="md:text-7xl lg:text-8xl leading-none text-6xl font-light text-white tracking-tighter">
              2M+
            </div>
            <div className="text-xl font-medium pl-1 text-neutral-500">
              Videos Generated
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex flex-col gap-2">
            <div className="md:text-7xl lg:text-8xl leading-none text-6xl font-light text-white tracking-tighter">
              4.9
            </div>
            <div className="text-xl font-medium pl-1 text-neutral-500">
              Average Rating
            </div>
          </div>
        </div>

        {/* Company Logos */}
        <div className="mt-24">
          <p className="text-lg font-medium mb-8 uppercase tracking-widest text-center md:text-left text-neutral-500">Trusted by industry leaders</p>
          <div className="flex flex-wrap gap-8 md:gap-12 hover:grayscale-0 transition-all duration-500 opacity-60 grayscale gap-x-8 gap-y-8 items-center justify-between">

            {/* Vercel Logo */}
            <svg xmlns="http://www.w3.org/2000/svg" width="120" height="32" viewBox="0 0 512 164" className="fill-white">
              <path fill="#ffffff" d="M81.778 0c45.342.357 81.67 35.451 81.826 82.635c.142 43.251-35.188 81.9-83.882 80.952C35.305 162.72-.974 126.542.02 79.302C.897 37.58 34.937.432 81.778 0M64.55 94.173c2.909 0 5.818.007 8.726-.003c1.391-.005 2.262.31 1.938 2.053c-.713 3.834-1.297 7.691-1.924 11.54q-1.77 10.88-3.529 21.763c-.112.691-.474 1.43.417 1.907c1.516.811 5.663-.221 6.52-1.652Q93 102.574 109.288 75.359c2.255-3.774 1.072-5.814-3.353-5.847q-7.636-.054-15.273 0c-1.58.009-2.655-.2-2.274-2.269c1.136-6.153 2.173-12.325 3.213-18.496q1.22-7.247 2.339-14.51c.111-.723.55-1.617-.626-2.047a6.16 6.16 0 0 0-6.733 2.338a51547 51547 0 0 0-25.063 41.784c-2.52 4.203-5.115 8.362-7.515 12.633c-1.8 3.199-.618 5.18 2.912 5.218c2.545.028 5.09.006 7.636.011"></path>
            </svg>

            {/* Stripe Logo */}
            <svg xmlns="http://www.w3.org/2000/svg" width="120" height="32" viewBox="0 0 512 134" className="fill-white">
              <path fill="#ffffff" d="m221.02 88.874l-5.524 17.025c-.152.567-.68.952-1.266.921h-13.327c-.805 0-1.033-.46-.922-1.149l23.005-66.373a20.9 20.9 0 0 0 1.155-7.02a.766.766 0 0 1 .689-.804h18.408c.555 0 .805.116.922.688l26.098 73.626c.228.555.117 1.032-.555 1.032h-14.954a1.16 1.16 0 0 1-1.266-.805l-5.864-17.141z"></path>
            </svg>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Landing;


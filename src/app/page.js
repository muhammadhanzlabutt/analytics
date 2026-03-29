import Image from "next/image";

export default function Home() {
  const avatars = [
    { name: "Dennis", img: "11" },
    { name: "Dominic", img: "12" },
    { name: "Peter", img: "13" },
    { name: "Michael", img: "14" },
    { name: "David", img: "15" },
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans selection:bg-[#FF4929] selection:text-white relative overflow-x-hidden">
      {/* Background Gradient */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.03)_0%,rgba(17,17,17,0)_60%)] pointer-events-none"></div>
      
      {/* Navigation - Fixed to top */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-[73px] border-b-[0.5px] border-[#737373]/60 bg-[#111]/80 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between px-[max(5vw,70px)]">
          <div className="w-[93px] h-[35px] flex items-center">
            <span className="text-[#A5A5A5] font-semibold tracking-[0.15em] text-[12px] uppercase flex items-center gap-[2px] leading-none">
              SYNTASK <span className="text-[10px]">&reg;</span>
            </span>
          </div>
          
          <div className="flex items-center gap-8">
            {[
              { name: "About Us", key: "A" },
              { name: "Services", key: "S" },
              { name: "Pricing", key: "P" },
            ].map((item) => (
               <div key={item.name} className="flex items-center gap-2 group cursor-pointer">
                <span className="text-sm font-medium text-white group-hover:text-[#FF4929] transition-colors">{item.name}</span>
                <div className="flex items-center justify-center px-1.5 py-0.5 rounded-md bg-[#222] border border-[#333] text-[10px] text-gray-400 opacity-80 group-hover:opacity-100 transition-opacity">
                  <span>⌥</span> <span className="ml-[1px]">{item.key}</span>
                </div>
              </div>
            ))}
          </div>

          <div>
            <button className="px-5 py-2.5 bg-[#222] hover:bg-[#2a2a2a] rounded-full text-sm font-medium transition-colors border border-transparent shadow-sm hover:border-[#333]">
              Create Account For Free
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="relative z-10 flex flex-col items-center">
        
        {/* Hero Section */}
        <div className="pt-[110px] flex flex-col items-center text-center px-6">
          <div className="w-[676px] max-w-full h-auto min-h-[258px] flex flex-col items-center mb-0">
            <h1 className="font-[family-name:var(--font-dm-sans)] text-[84px] font-medium tracking-tight leading-[88px] mb-3 text-[#F5F5F5]">
              Grow your users.<br />Smarter.
            </h1>
            <p className="font-[family-name:var(--font-dm-sans)] text-[20px] text-[#D6D6D6] max-w-[676px] leading-[35px]">
              Powerful, self-serve product and growth analytics to help you convert, 
              engage, and retain more users. Trusted by over 4,000 startups.
            </p>
          </div>
          
          <div className="mt-8">
            <button className="group flex items-center justify-center relative cursor-pointer outline-none">
              <div className="bg-[#FF4929] hover:bg-[#E03A1E] transition-colors text-white px-7 py-[14px] rounded-l-full font-medium text-[15px] z-10 pr-10 relative">
                Create Account For Free
              </div>
              <div className="bg-[#FF4929] group-hover:bg-[#E03A1E] transition-colors text-white h-[48px] w-[48px] rounded-full flex items-center justify-center -ml-6 border-4 border-[#111111] relative z-20">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="translate-x-[1px] -translate-y-[1px]">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </div>
            </button>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8 mb-[85px]">
            <div className="flex -space-x-3">
              {[10, 15, 20, 25, 30].map((imgId, idx) => (
                <div key={idx} className="w-10 h-10 rounded-full border-[3px] border-[#111111] overflow-hidden bg-[#222] relative z-20" style={{ zIndex: 10 - idx }}>
                  <img src={`https://i.pravatar.cc/100?img=${imgId}`} alt="User abstract" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="text-left flex flex-col gap-0.5">
              <div className="flex items-center gap-1.5 text-[#FFB020]">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-white font-medium text-sm leading-none pt-0.5">5.0</span>
              </div>
              <div className="text-[13px] text-[#8b8b8b]">
                from 200+ reviews
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Row Section */}
        <div className="w-full max-w-[1440px] px-[min(6.4vw,92px)] pb-[46px] relative">
          <div className="relative flex justify-between items-start gap-4 w-full">

            {/* Left Block */}
            <div className="bg-[#151515] border-[4px] border-[#0A0A0A] rounded-[24px] p-6 w-[392px] h-[244px] shadow-2xl z-10 flex flex-col justify-between flex-shrink-0">
              <div>
                <div className="flex items-center gap-3 mb-1.5">
                  <svg className="w-6 h-6 text-[#FF4929]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <h3 className="text-[18px] font-semibold text-white tracking-wide">Filter the most engaging users</h3>
                </div>
                <p className="text-[#8b8b8b] text-[14px] ml-9">See who loves your platform</p>
              </div>
              
              <div className="flex justify-between items-center px-2 py-3 relative z-20">
                {avatars.map((user, i) => (
                  <div key={user.name} className="flex flex-col items-center gap-2 relative">
                    <div className="w-[48px] h-[48px] rounded-full border-[1.5px] border-[#333] overflow-hidden bg-[#222] shadow-lg">
                      <img src={`https://i.pravatar.cc/100?img=${user.img}`} alt={user.name} className="w-full h-full object-cover" />
                    </div>
                    <span className="text-[12px] text-[#8b8b8b] font-medium">{user.name}</span>
                  </div>
                ))}
              </div>

              <button className="w-full py-3.5 bg-[#2B2B2B] hover:bg-[#333] transition-colors rounded-2xl text-[14px] font-bold text-white shadow-sm mt-1">
                Invite
              </button>
            </div>

            {/* Middle Block (Left-Aligned Tiers) */}
            <div className="w-[288px] h-[289px] z-10 flex flex-col gap-2 items-start flex-shrink-0">
              {/* Top Row: 78% Card and Dots */}
              <div className="flex gap-[22px] items-start">
                {/* 78% Card (176x173) */}
                <div className="bg-[#151515] hover:bg-[#1a1a1a] border-[4px] border-[#0A0A0A] rounded-[24px] p-6 w-[176px] h-[173px] flex flex-col justify-center items-center text-center transition-colors shadow-xl">
                  <div className="text-[48px] font-bold text-white mb-2 tracking-tight">78%</div>
                  <div className="text-[14px] text-[#8b8b8b] leading-[1.4] max-w-[130px]">
                    Of businesses don't check their <span className="text-white font-bold text-[15px]">analytics</span>.
                  </div>
                </div>
                
                {/* Dots Card (90x143) */}
                <div className="bg-[#151515] border-[4px] border-[#0A0A0A] rounded-[28px] w-[90px] h-[143px] flex flex-col justify-center items-center gap-[20px] transition-colors shadow-xl mt-[6px]">
                  {[1, 2, 3].map(row => (
                    <div key={row} className="flex gap-[18px]">
                       <div className={`w-[11px] h-[11px] rounded-full ${row === 3 ? 'bg-[#FF4929] shadow-[0_0_10px_rgba(255,73,41,0.6)]' : 'bg-[#444]'}`}></div>
                       <div className="w-[11px] h-[11px] rounded-full bg-[#444]"></div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Row: $1.5K Card (274x94) */}
              <div className="bg-[#151515] hover:bg-[#1a1a1a] border-[4px] border-[#0A0A0A] rounded-[24px] px-8 w-[274px] h-[94px] flex items-center justify-center gap-6 transition-colors shadow-xl">
                <div className="text-[36px] font-bold text-white tracking-tight">$1.5K</div>
                <div className="text-[13px] text-[#8b8b8b] leading-[1.3] text-left max-w-[130px]">
                  Average price to get a new <span className="text-white font-bold text-[14px]">power-user</span>.
                </div>
              </div>
            </div>

            {/* Right Block (Video Box - Unselected) */}
            <div className="w-[392px] h-[244px] z-10 flex-shrink-0 relative">
              <div className="w-full h-full rounded-[20px] overflow-hidden relative shadow-2xl bg-[#222] border-[4px] border-[#0A0A0A]">
                                <Image 
                  src="/assets/hero.png" 
                  alt="Hero Image" 
                  fill 
                  className="object-cover"
                  priority
                />
                <div className="absolute bottom-5 left-5 w-[52px] h-[52px] bg-[#333]/60 backdrop-blur-md rounded-[16px] flex items-center justify-center border border-white/10 hover:bg-[#333]/80 transition-colors cursor-pointer shadow-lg group">
                  <svg className="w-6 h-6 text-white ml-1 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

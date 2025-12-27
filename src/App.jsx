import { useEffect } from 'react'

export default function App() {
  useEffect(() => {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons()
    }
  }, [])

  return (
    <>
      <nav className="fixed w-full z-50 bg-club-dark/95 backdrop-blur-sm border-b border-club-gold/20 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
              <i data-lucide="laurel" className="h-8 w-8 text-club-gold"></i>
              <span className="font-serif text-2xl font-bold text-white tracking-wide">Invited<span className="text-club-gold">Games</span></span>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#philosophy" className="font-sans text-sm font-medium text-gray-300 hover:text-white transition-colors">Philosophy</a>
                <a href="#sports" className="font-sans text-sm font-medium text-gray-300 hover:text-white transition-colors">Junior Leagues</a>
                <a href="#schedule" className="font-sans text-sm font-medium text-gray-300 hover:text-white transition-colors">Fixtures</a>
                <a href="#membership" className="font-sans text-sm font-medium text-gray-300 hover:text-white transition-colors">Membership</a>
              </div>
            </div>
            <div className="hidden md:block">
              <button onClick={() => document.getElementById('membership')?.scrollIntoView()} className="bg-club-gold hover:bg-yellow-600 text-white font-medium py-2 px-6 rounded-sm shadow-md transition-all font-serif">
                Member Portal
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="relative bg-club-dark overflow-hidden pt-20">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-club-dark via-club-green to-club-dark opacity-90"></div>
          <div className="hero-pattern absolute inset-0"></div>
        </div>
        <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 flex flex-col items-center text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-club-gold/20 text-club-gold text-xs font-semibold tracking-wider uppercase mb-4 border border-club-gold/30">
            Ages 4 - 16
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight mb-6 text-shadow">
            The Country Club Experience <br/><span className="text-gray-300 italic font-light">for the Next Generation</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-300 font-light">
            Premier youth sports leagues exclusively for Junior Members. Soccer, Tennis, Golf, Pickleball, and more—organized with the hospitality you expect.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <a href="#sports" className="px-8 py-3 border border-transparent text-base font-medium rounded-sm text-club-dark bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition shadow-lg">
              View Sports
            </a>
            <a href="#membership" className="px-8 py-3 border border-white text-base font-medium rounded-sm text-white hover:bg-white/10 md:py-4 md:text-lg md:px-10 transition">
              Apply Now
            </a>
          </div>
        </div>
      </div>

      <section id="sports" className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-club-dark mb-12 border-l-4 border-club-gold pl-4">Junior Leagues</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="h-40 bg-gradient-to-br from-green-700 to-green-900 flex items-center justify-center relative">
                <i data-lucide="goal" className="h-16 w-16 text-white relative z-10 group-hover:scale-110 transition"></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-club-dark">Soccer</h3>
                <p className="text-xs text-club-gold font-bold uppercase mb-2">Fall & Spring</p>
                <p className="text-gray-600 text-sm mb-4">Developmental 7v7 and competitive 11v11 leagues. Professional coaching staff.</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li className="flex items-center"><i data-lucide="check" className="h-3 w-3 mr-2 text-club-green"></i> U6 - U16 Divisions</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="h-40 bg-gradient-to-br from-emerald-800 to-teal-900 flex items-center justify-center relative">
                <i data-lucide="trophy" className="h-16 w-16 text-white relative z-10 group-hover:scale-110 transition"></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-club-dark">Tennis Academy</h3>
                <p className="text-xs text-club-gold font-bold uppercase mb-2">Year-Round</p>
                <p className="text-gray-600 text-sm mb-4">USTA Junior Circuit pathways. Red Ball (U8) through High Performance.</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li className="flex items-center"><i data-lucide="check" className="h-3 w-3 mr-2 text-club-green"></i> Sat Mornings</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="h-40 bg-gradient-to-br from-lime-600 to-green-700 flex items-center justify-center relative">
                <i data-lucide="zap" className="h-16 w-16 text-white relative z-10 group-hover:scale-110 transition"></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-club-dark">Jr. Pickleball</h3>
                <p className="text-xs text-club-gold font-bold uppercase mb-2">Summer & Winter</p>
                <p className="text-gray-600 text-sm mb-4">Fast-paced fun. Family doubles tournaments and skill clinics.</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li className="flex items-center"><i data-lucide="check" className="h-3 w-3 mr-2 text-club-green"></i> Ages 6+</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="h-40 bg-gradient-to-br from-green-800 to-emerald-950 flex items-center justify-center relative">
                <i data-lucide="flag-triangle-right" className="h-16 w-16 text-white relative z-10 group-hover:scale-110 transition"></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-club-dark">PGA Jr. League</h3>
                <p className="text-xs text-club-gold font-bold uppercase mb-2">Summer</p>
                <p className="text-gray-600 text-sm mb-4">Team-based golf format. Scramble matches designed for fun and etiquette.</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li className="flex items-center"><i data-lucide="check" className="h-3 w-3 mr-2 text-club-green"></i> Twilight Matches</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="h-40 bg-gradient-to-br from-cyan-600 to-blue-700 flex items-center justify-center relative">
                <i data-lucide="droplets" className="h-16 w-16 text-white relative z-10 group-hover:scale-110 transition"></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-club-dark">Swim Team</h3>
                <p className="text-xs text-club-gold font-bold uppercase mb-2">Summer</p>
                <p className="text-gray-600 text-sm mb-4">Sharks & Minnows. Competitive relays and end-of-season pool parties.</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li className="flex items-center"><i data-lucide="check" className="h-3 w-3 mr-2 text-club-green"></i> Mon/Wed Practice</li>
                </ul>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
              <div className="h-40 bg-gradient-to-br from-indigo-800 to-purple-900 flex items-center justify-center relative">
                <i data-lucide="crosshair" className="h-16 w-16 text-white relative z-10 group-hover:scale-110 transition"></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-serif font-bold text-club-dark">Lacrosse</h3>
                <p className="text-xs text-club-gold font-bold uppercase mb-2">Spring</p>
                <p className="text-gray-600 text-sm mb-4">The fastest game on two feet. Full gear rentals available.</p>
                <ul className="text-xs text-gray-500 space-y-1">
                  <li className="flex items-center"><i data-lucide="check" className="h-3 w-3 mr-2 text-club-green"></i> Boys & Girls Divs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="schedule" className="py-20 bg-club-dark text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold mb-8">Weekend Fixtures</h2>
          <div className="bg-white/5 rounded-lg border border-white/10 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 border-b border-white/10 hover:bg-white/10 transition">
              <div className="flex items-center gap-4 mb-2 sm:mb-0">
                <div className="bg-club-green p-3 rounded text-center w-16">
                  <span className="block text-xs uppercase text-club-gold font-bold">OCT</span>
                  <span className="block text-xl font-bold">24</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg">U10 Soccer: Stonebriar vs. Gleneagles</h4>
                  <p className="text-sm text-gray-400">North Region • Field 1</p>
                </div>
              </div>
              <div className="text-right">
                <span className="block text-xl font-mono">09:00 AM</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 border-b border-white/10 hover:bg-white/10 transition">
              <div className="flex items-center gap-4 mb-2 sm:mb-0">
                <div className="bg-club-green p-3 rounded text-center w-16">
                  <span className="block text-xs uppercase text-club-gold font-bold">OCT</span>
                  <span className="block text-xl font-bold">24</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg">U12 Tennis: Brookhaven vs. Prestonwood</h4>
                  <p className="text-sm text-gray-400">North Region • Courts 1-4</p>
                </div>
              </div>
              <div className="text-right">
                <span className="block text-xl font-mono">10:30 AM</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 hover:bg-white/10 transition">
              <div className="flex items-center gap-4 mb-2 sm:mb-0">
                <div className="bg-club-green p-3 rounded text-center w-16">
                  <span className="block text-xs uppercase text-club-gold font-bold">OCT</span>
                  <span className="block text-xl font-bold">25</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg">U8 T-Ball: Royal Oaks vs. Dallas CC</h4>
                  <p className="text-sm text-gray-400">South Region • Diamond 2</p>
                </div>
              </div>
              <div className="text-right">
                <span className="block text-xl font-mono">02:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="membership" className="py-24 bg-club-cream relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-club-gold to-transparent opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold text-club-dark mb-4">Membership Options</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            Priority registration given to members of Partner Clubs.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-gray-400">
              <h3 className="text-2xl font-bold text-club-dark mb-2">Single Season</h3>
              <p className="text-gray-500 mb-6">One sport, one season.</p>
              <div className="text-4xl font-serif font-bold text-club-dark mb-6">$395<span className="text-base font-sans font-normal text-gray-400">/season</span></div>
              <ul className="text-left text-gray-600 space-y-3 mb-8 pl-4">
                <li className="flex items-center"><i data-lucide="check" className="h-4 w-4 mr-2 text-club-green"></i> Premium Uniform Kit</li>
                <li className="flex items-center"><i data-lucide="check" className="h-4 w-4 mr-2 text-club-green"></i> 8-Game Guarantee</li>
              </ul>
              <button className="w-full py-3 bg-gray-100 text-club-dark font-bold hover:bg-gray-200 transition rounded-sm">Register</button>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-club-gold transform md:-translate-y-4 relative">
              <div className="absolute top-0 right-0 bg-club-gold text-white text-xs font-bold px-3 py-1 rounded-bl">BEST VALUE</div>
              <h3 className="text-2xl font-bold text-club-dark mb-2">Multi-Sport Pass</h3>
              <p className="text-gray-500 mb-6">Unlimited access year-round.</p>
              <div className="text-4xl font-serif font-bold text-club-dark mb-6">$550<span className="text-base font-sans font-normal text-gray-400">/year</span></div>
              <ul className="text-left text-gray-600 space-y-3 mb-8 pl-4">
                <li className="flex items-center"><i data-lucide="check" className="h-4 w-4 mr-2 text-club-gold"></i> Access to all 4 seasons</li>
                <li className="flex items-center"><i data-lucide="check" className="h-4 w-4 mr-2 text-club-gold"></i> Priority Practice Times</li>
                <li className="flex items-center"><i data-lucide="check" className="h-4 w-4 mr-2 text-club-gold"></i> Summer Camp Discounts</li>
              </ul>
              <button className="w-full py-3 bg-club-dark text-white font-bold hover:bg-club-green transition rounded-sm shadow-lg">Purchase Pass</button>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-club-dark text-gray-400 border-t border-white/10 py-12 text-center">
        <p className="font-serif text-white text-lg">Invited<span className="text-club-gold">Games</span></p>
        <p className="text-sm mt-2">&copy; 2025 Invited Games LLC. Dallas, TX.</p>
      </footer>
    </>
  )
}
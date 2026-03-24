import React, { useState } from 'react';
import { 
  Phone, Star, CheckCircle, MapPin, Clock, Shield, Leaf, 
  Snowflake, Scissors, ArrowRight, Menu, X, ChevronRight,
  Sprout, Trees, ThumbsUp
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 selection:bg-emerald-200">
      
      {/* TOP BAR */}
      <div className="bg-emerald-900 text-white py-2 px-4 text-sm font-medium hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><MapPin size={16} className="text-amber-400" /> Serving Oakwood, Pine Valley & Surrounding Suburbs</span>
            <span className="flex items-center gap-1"><Clock size={16} className="text-amber-400" /> Mon-Sat: 7am - 6pm</span>
          </div>
          <div className="flex items-center gap-2 font-bold">
            <Phone size={16} className="text-amber-400" />
            <a href="tel:5551234567" className="hover:text-amber-400 transition-colors">(555) 123-4567</a>
          </div>
        </div>
      </div>

      {/* NAVBAR */}
      <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-emerald-900 rounded-lg flex items-center justify-center">
                <Leaf className="text-amber-400" size={24} />
              </div>
              <span className="font-black text-2xl tracking-tight text-emerald-900 uppercase">Big Buck<span className="text-neutral-900">Lawncare</span></span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#services" className="text-neutral-600 hover:text-emerald-900 font-semibold transition-colors">Services</a>
              <a href="#gallery" className="text-neutral-600 hover:text-emerald-900 font-semibold transition-colors">Our Work</a>
              <a href="#reviews" className="text-neutral-600 hover:text-emerald-900 font-semibold transition-colors">Reviews</a>
              <a href="#quote" className="bg-amber-500 hover:bg-amber-600 text-neutral-900 font-bold px-6 py-3 rounded-md shadow-md transition-all transform hover:-translate-y-0.5 flex items-center gap-2">
                Get a Free Quote <ArrowRight size={18} />
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-neutral-900 hover:text-emerald-900 focus:outline-none"
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-neutral-100 absolute w-full shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-semibold text-neutral-900 border-b border-neutral-50">Services</a>
              <a href="#gallery" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-semibold text-neutral-900 border-b border-neutral-50">Our Work</a>
              <a href="#reviews" onClick={() => setIsMenuOpen(false)} className="block px-3 py-4 text-base font-semibold text-neutral-900 border-b border-neutral-50">Reviews</a>
              <a href="tel:5551234567" className="block px-3 py-4 text-base font-bold text-emerald-900 flex items-center gap-2">
                <Phone size={18} /> (555) 123-4567
              </a>
              <div className="pt-4">
                <a href="#quote" onClick={() => setIsMenuOpen(false)} className="block w-full text-center bg-amber-500 text-neutral-900 font-bold px-6 py-4 rounded-md shadow-md">
                  Get a Free Quote
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="relative bg-neutral-900 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://picsum.photos/seed/lawncare123/1920/1080?blur=2" 
            alt="Beautifully manicured suburban lawn" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-neutral-900/60"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/50 border border-emerald-700/50 text-emerald-100 text-sm font-semibold mb-6">
              <Star className="text-amber-400 fill-amber-400" size={14} />
              <span>Top-Rated Landscaping in Your Area</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6">
              Premium Lawncare That Makes Your Yard <span className="text-amber-400">Stand Out.</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-neutral-200 mb-10 font-medium leading-relaxed max-w-2xl">
              Reliable, consistent, and professional landscaping services for homeowners who value curb appeal and their weekend free time.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#quote" className="bg-amber-500 hover:bg-amber-400 text-neutral-900 font-bold text-lg px-8 py-4 rounded-md shadow-lg transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 text-center">
                Get a Free Quote <ArrowRight size={20} />
              </a>
              <a href="tel:5551234567" className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-bold text-lg px-8 py-4 rounded-md transition-all flex items-center justify-center gap-2 text-center">
                <Phone size={20} /> Call Now
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm font-medium text-neutral-300">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-emerald-400" size={18} />
                <span>Fully Licensed & Insured</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-emerald-400" size={18} />
                <span>10+ Years Experience</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF SECTION */}
      <section id="reviews" className="py-16 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-neutral-900 mb-4">Trusted by Your Neighbors</h2>
            <div className="flex justify-center items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="text-amber-400 fill-amber-400" size={24} />
              ))}
            </div>
            <p className="text-neutral-600 font-medium">Over 150+ 5-Star Reviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-neutral-50 p-8 rounded-xl border border-neutral-100 shadow-sm relative">
              <div className="absolute -top-4 left-8 bg-amber-400 text-neutral-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Verified Client</div>
              <div className="flex gap-1 mb-4 mt-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="text-amber-400 fill-amber-400" size={16} />)}
              </div>
              <p className="text-neutral-700 italic mb-6 leading-relaxed">"Big Buck Lawncare transformed our overgrown yard into a masterpiece. They show up on time, every single week. The stripes on my lawn look like a golf course."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center font-bold text-emerald-900">ST</div>
                <div>
                  <p className="font-bold text-neutral-900">Sarah T.</p>
                  <p className="text-sm text-neutral-500">Oakwood Estates</p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-neutral-50 p-8 rounded-xl border border-neutral-100 shadow-sm relative">
              <div className="absolute -top-4 left-8 bg-amber-400 text-neutral-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Verified Client</div>
              <div className="flex gap-1 mb-4 mt-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="text-amber-400 fill-amber-400" size={16} />)}
              </div>
              <p className="text-neutral-700 italic mb-6 leading-relaxed">"Finally, a landscaping company that actually answers the phone and does what they say. They did a massive spring cleanup and mulching job for us. Highly recommend!"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center font-bold text-emerald-900">MR</div>
                <div>
                  <p className="font-bold text-neutral-900">Mike R.</p>
                  <p className="text-sm text-neutral-500">Pine Valley</p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-neutral-50 p-8 rounded-xl border border-neutral-100 shadow-sm relative">
              <div className="absolute -top-4 left-8 bg-amber-400 text-neutral-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Verified Client</div>
              <div className="flex gap-1 mb-4 mt-2">
                {[...Array(5)].map((_, i) => <Star key={i} className="text-amber-400 fill-amber-400" size={16} />)}
              </div>
              <p className="text-neutral-700 italic mb-6 leading-relaxed">"Our lawn has never looked this green and weed-free. The attention to detail is unmatched. They even blow the grass clippings off the driveway and patio."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center font-bold text-emerald-900">ED</div>
                <div>
                  <p className="font-bold text-neutral-900">Emily & John D.</p>
                  <p className="text-sm text-neutral-500">Maplewood</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-emerald-700 font-bold tracking-wide uppercase text-sm mb-2">What We Do</h2>
            <h3 className="text-4xl font-black text-neutral-900 mb-6">Professional Services for a Flawless Property</h3>
            <p className="text-lg text-neutral-600">We don't just cut grass; we manage your property's entire exterior appearance so you can enjoy your weekends.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow group">
              <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-900 transition-colors">
                <Scissors className="text-emerald-700 group-hover:text-amber-400" size={28} />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-3">Lawn Mowing & Maintenance</h4>
              <p className="text-neutral-600 leading-relaxed">Keep your grass perfectly manicured all season long without lifting a finger. Includes mowing, string trimming, and hard surface blow-off.</p>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow group">
              <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-900 transition-colors">
                <Trees className="text-emerald-700 group-hover:text-amber-400" size={28} />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-3">Landscaping Design</h4>
              <p className="text-neutral-600 leading-relaxed">Upgrade your curb appeal with custom planting, hardscaping, and design. We turn boring yards into neighborhood showpieces.</p>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow group">
              <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-900 transition-colors">
                <Sprout className="text-emerald-700 group-hover:text-amber-400" size={28} />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-3">Mulching & Edging</h4>
              <p className="text-neutral-600 leading-relaxed">Instantly refresh your garden beds with premium mulch and crisp, clean edges. Suppresses weeds and locks in moisture.</p>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow group">
              <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-900 transition-colors">
                <Leaf className="text-emerald-700 group-hover:text-amber-400" size={28} />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-3">Seasonal Cleanups</h4>
              <p className="text-neutral-600 leading-relaxed">Clear out leaves, debris, and overgrowth. We prepare your yard for winter in the fall, and wake it up beautifully in the spring.</p>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-xl shadow-sm border border-neutral-100 hover:shadow-md transition-shadow group">
              <div className="w-14 h-14 bg-emerald-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-emerald-900 transition-colors">
                <Snowflake className="text-emerald-700 group-hover:text-amber-400" size={28} />
              </div>
              <h4 className="text-xl font-bold text-neutral-900 mb-3">Snow Removal</h4>
              <p className="text-neutral-600 leading-relaxed">Reliable, fast snow clearing so you can safely leave your driveway all winter. We monitor storms 24/7 so you don't have to worry.</p>
            </div>
            
            {/* CTA Card */}
            <div className="bg-emerald-900 p-8 rounded-xl shadow-sm flex flex-col justify-center items-center text-center">
              <h4 className="text-2xl font-bold text-white mb-4">Need a Custom Project?</h4>
              <p className="text-emerald-100 mb-6">We handle projects of all sizes. Let's discuss your vision.</p>
              <a href="#quote" className="bg-amber-500 hover:bg-amber-400 text-neutral-900 font-bold px-6 py-3 rounded-md transition-colors w-full">
                Get a Custom Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE & AFTER GALLERY */}
      <section id="gallery" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black text-neutral-900 mb-4">Real Results. Real Curb Appeal.</h2>
              <p className="text-lg text-neutral-600">See the difference professional care makes. We pride ourselves on dramatic transformations.</p>
            </div>
            <a href="#quote" className="text-emerald-700 font-bold flex items-center gap-2 hover:text-emerald-800 transition-colors whitespace-nowrap">
              Want these results? Get a quote <ChevronRight size={20} />
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="group rounded-xl overflow-hidden shadow-md border border-neutral-100">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                {/* Simulated split image for Before/After */}
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 relative border-r-4 border-white z-10">
                    <img src="https://picsum.photos/seed/overgrown1/800/600" alt="Before landscaping" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded backdrop-blur-sm">BEFORE</div>
                  </div>
                  <div className="w-1/2 relative">
                    <img src="https://picsum.photos/seed/manicured1/800/600" alt="After landscaping" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded shadow-sm">AFTER</div>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h4 className="text-xl font-bold text-neutral-900 mb-2">Spring Cleanup & Mulch Installation</h4>
                <p className="text-neutral-600">Removed winter debris, redefined bed edges, and installed premium dark brown mulch for instant contrast.</p>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group rounded-xl overflow-hidden shadow-md border border-neutral-100">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                <div className="absolute inset-0 flex">
                  <div className="w-1/2 relative border-r-4 border-white z-10">
                    <img src="https://picsum.photos/seed/messyyard2/800/600" alt="Before landscaping" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 left-4 bg-black/70 text-white text-xs font-bold px-3 py-1 rounded backdrop-blur-sm">BEFORE</div>
                  </div>
                  <div className="w-1/2 relative">
                    <img src="https://picsum.photos/seed/cleanlandscaping2/800/600" alt="After landscaping" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute top-4 right-4 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded shadow-sm">AFTER</div>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-white">
                <h4 className="text-xl font-bold text-neutral-900 mb-2">Overgrown Property Restoration</h4>
                <p className="text-neutral-600">Complete property reset. Trimmed overgrown shrubs, removed dead plants, and established a healthy mowing routine.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US & PROCESS */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Why Choose Us */}
            <div>
              <h2 className="text-emerald-400 font-bold tracking-wide uppercase text-sm mb-2">The Big Buck Difference</h2>
              <h3 className="text-3xl md:text-4xl font-black mb-8">Why Homeowners Trust Us With Their Property</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-800/50 rounded-full flex items-center justify-center border border-emerald-700">
                    <Clock className="text-amber-400" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Reliable Scheduling</h4>
                    <p className="text-neutral-400">We show up when we say we will. No guessing when your lawn will be cut.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-800/50 rounded-full flex items-center justify-center border border-emerald-700">
                    <Shield className="text-amber-400" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Professional Equipment</h4>
                    <p className="text-neutral-400">We use commercial-grade mowers with sharp blades for a cleaner, healthier cut that prevents disease.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-800/50 rounded-full flex items-center justify-center border border-emerald-700">
                    <CheckCircle className="text-amber-400" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Insane Attention to Detail</h4>
                    <p className="text-neutral-400">We don't cut corners. We edge perfectly, trim neatly, and blow off all hard surfaces before leaving.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-emerald-800/50 rounded-full flex items-center justify-center border border-emerald-700">
                    <ThumbsUp className="text-amber-400" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">100% Satisfaction Guarantee</h4>
                    <p className="text-neutral-400">If you're not happy with our work, we'll come back and fix it for free. No questions asked.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Process */}
            <div className="bg-neutral-800 p-8 md:p-10 rounded-2xl border border-neutral-700">
              <h3 className="text-2xl font-black mb-8 text-center">How It Works</h3>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-6 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-neutral-600 before:to-transparent">
                
                {/* Step 1 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-neutral-800 bg-amber-500 text-neutral-900 font-black text-lg shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    1
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-4 rounded-xl border border-neutral-700 bg-neutral-800/50 shadow-sm">
                    <h4 className="font-bold text-lg mb-1 text-white">Request a Quote</h4>
                    <p className="text-neutral-400 text-sm">Fill out our quick form below or call us directly. It takes 60 seconds.</p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-neutral-800 bg-amber-500 text-neutral-900 font-black text-lg shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    2
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-4 rounded-xl border border-neutral-700 bg-neutral-800/50 shadow-sm">
                    <h4 className="font-bold text-lg mb-1 text-white">We Assess & Price</h4>
                    <p className="text-neutral-400 text-sm">We'll review your property (often remotely) and provide fast, transparent pricing.</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full border-4 border-neutral-800 bg-amber-500 text-neutral-900 font-black text-lg shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    3
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] p-4 rounded-xl border border-emerald-900/50 bg-emerald-900/20 shadow-sm">
                    <h4 className="font-bold text-lg mb-1 text-emerald-400">We Handle Everything</h4>
                    <p className="text-neutral-400 text-sm">Sit back, relax, and enjoy your beautiful yard while we do the heavy lifting.</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LEAD CAPTURE SECTION */}
      <section id="quote" className="py-24 bg-emerald-900 relative">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
            
            {/* Form Side */}
            <div className="p-8 md:p-12 md:w-3/5">
              <div className="mb-8">
                <h2 className="text-3xl md:text-4xl font-black text-neutral-900 mb-3">Get Your Free Lawncare Quote Today</h2>
                <p className="text-neutral-600 font-medium">Fill out the form below and we'll get back to you with a fast, no-obligation quote.</p>
              </div>

              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-neutral-700 mb-1">Full Name *</label>
                    <input type="text" id="name" className="w-full px-4 py-3 rounded-md border border-neutral-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow" placeholder="John Doe" required />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-neutral-700 mb-1">Phone Number *</label>
                    <input type="tel" id="phone" className="w-full px-4 py-3 rounded-md border border-neutral-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow" placeholder="(555) 123-4567" required />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-neutral-700 mb-1">Email Address</label>
                  <input type="email" id="email" className="w-full px-4 py-3 rounded-md border border-neutral-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow" placeholder="john@example.com" />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-bold text-neutral-700 mb-1">Property Address *</label>
                  <input type="text" id="address" className="w-full px-4 py-3 rounded-md border border-neutral-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow" placeholder="123 Main St, City, Zip" required />
                </div>

                <div>
                  <label htmlFor="service" className="block text-sm font-bold text-neutral-700 mb-1">Service Needed *</label>
                  <select id="service" className="w-full px-4 py-3 rounded-md border border-neutral-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-shadow bg-white" required>
                    <option value="">Select a service...</option>
                    <option value="mowing">Weekly Mowing & Maintenance</option>
                    <option value="cleanup">Spring/Fall Cleanup</option>
                    <option value="mulch">Mulch Installation</option>
                    <option value="landscaping">Landscaping Design/Install</option>
                    <option value="other">Other / Multiple Services</option>
                  </select>
                </div>

                <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-neutral-900 font-black text-lg py-4 rounded-md shadow-md transition-all transform hover:-translate-y-0.5 mt-4">
                  Request My Free Quote
                </button>
                <p className="text-center text-xs text-neutral-500 mt-3 flex items-center justify-center gap-1">
                  <Shield size={12} /> Your information is secure and never shared.
                </p>
              </form>
            </div>

            {/* Urgency/Info Side */}
            <div className="bg-neutral-50 p-8 md:p-12 md:w-2/5 border-t md:border-t-0 md:border-l border-neutral-200 flex flex-col justify-center">
              <div className="bg-red-100 text-red-800 font-bold px-4 py-2 rounded-md inline-block mb-6 text-sm border border-red-200 self-start">
                🔥 High Demand
              </div>
              
              <h3 className="text-2xl font-black text-neutral-900 mb-4">Limited Weekly Slots Available</h3>
              <p className="text-neutral-600 mb-8 leading-relaxed">Due to high demand in the area, we only have a few spots left for weekly maintenance clients this season. Contact us today to secure your spot.</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <Clock size={16} />
                  </div>
                  <span className="font-bold text-neutral-800">Same-Day Response Guaranteed</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <CheckCircle size={16} />
                  </div>
                  <span className="font-bold text-neutral-800">No Hidden Fees or Contracts</span>
                </div>
              </div>

              <div className="pt-6 border-t border-neutral-200">
                <p className="text-sm text-neutral-500 mb-2">Prefer to call?</p>
                <a href="tel:5551234567" className="text-2xl font-black text-emerald-900 hover:text-emerald-700 flex items-center gap-2 transition-colors">
                  <Phone size={24} /> (555) 123-4567
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LOCAL TRUST SECTION */}
      <section className="py-12 bg-white border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-4">Proudly Serving Our Community</p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-lg font-medium text-neutral-700">
            <span className="flex items-center gap-1"><MapPin size={18} className="text-emerald-600" /> Oakwood</span>
            <span className="flex items-center gap-1"><MapPin size={18} className="text-emerald-600" /> Pine Valley</span>
            <span className="flex items-center gap-1"><MapPin size={18} className="text-emerald-600" /> Maplewood</span>
            <span className="flex items-center gap-1"><MapPin size={18} className="text-emerald-600" /> Cedar Creek</span>
          </div>
          <p className="mt-6 text-neutral-500 font-medium">Locally owned and operated. We live in the communities we serve.</p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 bg-emerald-900 text-center px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready for a Better Lawn?</h2>
          <p className="text-xl text-emerald-100 mb-10">Spots fill up quickly — request your quote today and let us handle the hard work.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#quote" className="bg-amber-500 hover:bg-amber-400 text-neutral-900 font-bold text-lg px-8 py-4 rounded-md shadow-lg transition-all transform hover:-translate-y-1">
              Get Your Free Quote
            </a>
            <a href="tel:5551234567" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-emerald-900 font-bold text-lg px-8 py-4 rounded-md transition-all flex items-center justify-center gap-2">
              <Phone size={20} /> (555) 123-4567
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-neutral-950 text-neutral-400 py-12 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-emerald-900 rounded flex items-center justify-center">
                  <Leaf className="text-amber-400" size={18} />
                </div>
                <span className="font-black text-xl tracking-tight text-white uppercase">Big Buck<span className="text-neutral-500">Lawncare</span></span>
              </div>
              <p className="mb-4 max-w-sm">Premium landscaping and lawn maintenance services for homeowners who value quality, reliability, and curb appeal.</p>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Contact Us</h4>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><Phone size={16} /> (555) 123-4567</li>
                <li className="flex items-center gap-2"><MapPin size={16} /> 123 Mower Lane, Oakwood</li>
                <li className="flex items-center gap-2"><Clock size={16} /> Mon-Sat: 7am - 6pm</li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-4 uppercase text-sm tracking-wider">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Our Work</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
                <li><a href="#quote" className="hover:text-white transition-colors">Get a Quote</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {new Date().getFullYear()} Big Buck Lawncare. All rights reserved.</p>
            <div className="mt-4 md:mt-0 space-x-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* MARKETING STRATEGY NOTES */}
      <div className="bg-neutral-100 border-t-4 border-amber-500 p-8 text-sm text-neutral-700">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-amber-500 text-neutral-900 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Bonus</div>
            <h3 className="font-black text-xl text-neutral-900">A/B Testing & Marketing Strategy Notes</h3>
          </div>
          <p className="mb-6 text-neutral-600">Use these variations to optimize your conversion rate over time.</p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-200">
              <h4 className="font-bold text-emerald-900 mb-3 text-base border-b border-neutral-100 pb-2">Headline Variations</h4>
              <ul className="space-y-3">
                <li className="flex gap-2"><ArrowRight size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span><strong>Pain-point focus:</strong> "Stop Wasting Your Weekends. Let Us Handle the Lawn."</span></li>
                <li className="flex gap-2"><ArrowRight size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span><strong>Trust/Local focus:</strong> "The Most Reliable Lawncare Service in [City Name]."</span></li>
                <li className="flex gap-2"><ArrowRight size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span><strong>Outcome/Status focus:</strong> "Get the Best Looking Yard on the Block. Guaranteed."</span></li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-200">
              <h4 className="font-bold text-emerald-900 mb-3 text-base border-b border-neutral-100 pb-2">CTA Variations</h4>
              <ul className="space-y-3">
                <li className="flex gap-2"><ArrowRight size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>"Claim Your Free Estimate"</span></li>
                <li className="flex gap-2"><ArrowRight size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span>"See Pricing & Availability"</span></li>
              </ul>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-neutral-200">
              <h4 className="font-bold text-emerald-900 mb-3 text-base border-b border-neutral-100 pb-2">Irresistible Offers</h4>
              <ul className="space-y-3">
                <li className="flex gap-2"><ArrowRight size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span><strong>The Bundle:</strong> "Sign up for weekly mowing and get your first spring cleanup 50% off."</span></li>
                <li className="flex gap-2"><ArrowRight size={16} className="text-amber-500 shrink-0 mt-0.5" /> <span><strong>The Guarantee:</strong> "If we miss a scheduled cut without notifying you, your next cut is free."</span></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

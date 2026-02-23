import { UnderlineLink } from "./UnderlineLink";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 bg-black py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-12 lg:col-span-5">
            <div className="text-2xl font-[900] tracking-tighter text-white mb-6">SKYLITE GROUP</div>
            <p className="max-w-md text-sm font-medium leading-relaxed text-white/40">
               Engineering foundations for modern spaces and industry leaders. 
               Integrated excellence across interiors, construction, marketing, and distribution.
            </p>
          </div>
          
          <div className="md:col-span-6 lg:col-span-3">
             <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-6">Contact</div>
             <div className="space-y-4 text-sm font-medium text-white/50">
                <p>+91 6282592098</p>
                <p>skylitegroupindia@gmail.com</p>
                <p className="leading-relaxed">
                   N.H Elavoor Kavala Puliyanam Rd, Karukutty, Angamaly, Kerala
                </p>
             </div>
          </div>

          <div className="md:col-span-6 lg:col-span-4">
             <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20 mb-6">Our Locations</div>
             <div className="space-y-6 text-[11px] font-medium text-white/40 leading-relaxed">
                <div>
                   <div className="text-white/60 mb-1">HQ - Angamaly</div>
                   <p>N.H Elavoor Kavala Puliyanam Rd, Karukutty, Kerala 683576</p>
                </div>
                <div>
                   <div className="text-white/60 mb-1">KAV Branch - Karnataka</div>
                   <p>4QGF+G9X Thimmasandra Gate, Hoskote, Sulibele 562165</p>
                </div>
                <div>
                   <div className="text-white/60 mb-1">Fenix Branch - Thrissur</div>
                   <p>#17/456C, Y Junction, Koratty 680308, Kerala</p>
                </div>
             </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between border-t border-white/5 pt-10 md:flex-row">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">
            © 1998 - 2026 SkyLite Group India
          </div>
          <div className="mt-4 flex gap-8 md:mt-0 text-[10px] font-bold uppercase tracking-[0.3em] text-white/20">
             <span>Terms</span>
             <span>Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

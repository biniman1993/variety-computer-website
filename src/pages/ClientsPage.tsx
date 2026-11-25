import type { CSSProperties } from 'react';
import { ArrowRight, Building2, FileText } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { CONTACT_HASH } from '@/lib/routes';
import cityAdministrationLetter from '@/assets/addis-ababa-city-administration-letter.png';
import investmentLetterShowcase from '@/assets/ethiopian-investment-commission-letter-showcase.png';
import supremeCourtLetter from '@/assets/federal-supreme-court-letter-showcase.png';
import investmentCommissionLetter from '@/assets/ethiopian-investment-commission-appreciation-letter.png';
import allAppreciationLetters from '@/assets/variety-computer-letters-of-appreciation.pdf';

const clients = [
  'Office of Prime Minister',
  'Ministry of Finance',
  'Ministry of Defence',
  'Ministry of Peace',
  'Ministry of Justice',
  'Ministry of Revenues',
  'Ministry of Foreign Affairs',
  'Ministry of Trade and Regional Integration',
  'Ministry of Transport and Logistics',
  'Ministry of Water and Energy',
  'Ministry of Works and Urban Development',
  'Ministry of Urban and Infrastructure Development',
  'Ministry of Innovation and Technology',
  'Ministry of Mines and Petroleum',
  'Ministry of Agriculture',
  'Ministry of Education',
  'Ministry of Health',
  'Ministry of Labour and Skills',
  'Ministry of Women and Social Affairs',
  'Ministry of Culture and Tourism',
  'Ethiopian Airlines',
  'Ethio-telecom',
  'Ethiopian Railways Corporation',
  'Ethiopian Roads Authority',
];

const recommendationLetters = [
  { organization: 'Ethiopian Investment Commission', image: investmentLetterShowcase },
  { organization: 'Addis Ababa City Administration', image: cityAdministrationLetter },
  { organization: 'Federal Supreme Court', image: supremeCourtLetter },
  { organization: 'Ethiopian Investment Commission', image: investmentCommissionLetter },
];

function ClientRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="brands-row" aria-hidden={hidden}>
      {clients.map((client, index) => (
        <div
          key={`${client}-${hidden ? 'copy' : 'main'}`}
          className="client-logo-chip"
          style={{ '--client-tilt': index % 2 === 0 ? '-1deg' : '1deg' } as CSSProperties}
        >
          <span className="client-logo-mark"><Building2 size={19} strokeWidth={2.2} /></span>
          <span>{client}</span>
        </div>
      ))}
    </div>
  );
}

export function ClientsPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-[#112746]">
      <Navbar />
      <section className="relative overflow-hidden bg-[#071a35] px-6 pb-24 pt-40 text-white sm:px-10 sm:pb-28 sm:pt-48 lg:px-12">
        <img
          src="https://images.pexels.com/photos/17489151/pexels-photo-17489151.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,26,53,0.62)_0%,rgba(7,26,53,0.92)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1 bg-[#ff4500]" />
        <div className="relative mx-auto max-w-[900px] text-center reveal-up">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#ff789c]">Our Clients</p>
          <h1 className="mt-4 text-[38px] font-extrabold leading-[1.1] tracking-[-0.06em] sm:text-[58px]">Organizations We Serve</h1>
          <p className="mx-auto mt-5 max-w-[700px] text-[16px] leading-7 text-white/80">
            We are proud to work with leading public institutions, national organizations, and businesses across Ethiopia.
          </p>
        </div>
      </section>

      <section className="overflow-hidden bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 text-center sm:px-10 lg:px-12">
          <p className="section-kicker">Trusted Partnerships</p>
          <h2 className="mt-3 text-[32px] font-extrabold tracking-[-0.055em] sm:text-[46px]">Our Clients</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[15px] leading-7 text-[#7287a1]">Organizations that trust Variety Computer for dependable technology products and professional support.</p>
          <span className="mx-auto mt-5 block h-[3px] w-20 bg-[#ff4500]" />
        </div>

        <div className="brands-viewport mt-14" aria-label="Organizations served">
          <div className="brands-track">
            <ClientRow />
            <ClientRow hidden />
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-[760px] px-6 text-center sm:px-10">
          <p className="text-[15px] leading-7 text-[#425a76]">Our partnerships are built on quality, responsiveness, and a shared commitment to helping organizations work better through technology.</p>
          <a href={CONTACT_HASH} className="group mt-7 inline-flex items-center gap-2 rounded-md bg-[#ff4500] px-6 py-3 text-[14px] font-extrabold text-white shadow-[0_12px_24px_rgba(237,20,80,0.18)] transition-all hover:-translate-y-1 hover:bg-[#c90d42]">
            Work With Us <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>

      <section id="recommendation-letters" className="bg-[#f8fafc] px-6 py-20 sm:px-10 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1320px]">
          <div className="reveal-up text-center">
            <p className="section-kicker">Recognition for Our Work</p>
            <h2 className="mt-3 text-[32px] font-extrabold tracking-[-0.055em] sm:text-[46px]">Letters of Appreciation</h2>
            <p className="mx-auto mt-4 max-w-[680px] text-[15px] leading-7 text-[#7287a1]">
              We value the trust of the organizations we serve. These letters recognize our work and service.
            </p>
            <span className="mx-auto mt-5 block h-[3px] w-20 bg-[#ff4500]" />
          </div>

          <div className="mx-auto mt-12 grid max-w-[1320px] gap-7 sm:grid-cols-2 xl:grid-cols-4">
            {recommendationLetters.map(({ organization, image }, index) => (
              <article
                key={image}
                className="recommendation-letter-card reveal-up"
                style={{ animationDelay: `${index * 100}ms` }}
                onContextMenu={(event) => event.preventDefault()}
              >
                <div className="recommendation-letter-image">
                  <img
                    src={image}
                    alt={`Watermarked letter of appreciation from ${organization}`}
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-[16px] font-extrabold text-[#112746]">{organization}</h3>
                  <p className="mt-1 text-[13px] font-semibold text-[#7287a1]">Letter of Appreciation</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <a
              href={allAppreciationLetters}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#ff4500] px-7 py-3 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(255,69,0,0.2)] transition hover:-translate-y-0.5 hover:bg-[#e63e00]"
            >
              <FileText size={18} /> View All Appreciation Letters (PDF)
            </a>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}

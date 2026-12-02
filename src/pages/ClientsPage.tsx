import type { CSSProperties } from 'react';
import { ArrowRight, FileText, Landmark } from 'lucide-react';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { CONTACT_HASH } from '@/lib/routes';
import cityAdministrationLetter from '@/assets/addis-ababa-city-administration-letter.png';
import investmentLetterShowcase from '@/assets/ethiopian-investment-commission-letter-showcase.png';
import supremeCourtLetter from '@/assets/federal-supreme-court-letter-showcase.png';
import investmentCommissionLetter from '@/assets/ethiopian-investment-commission-appreciation-letter.png';
import allAppreciationLetters from '@/assets/variety-computer-letters-of-appreciation.pdf';
import ministryPeaceLogo from '@/assets/awardlogo/Ministry of Peace.webp';
import ministryJusticeLogo from '@/assets/awardlogo/Ministry of Justice.webp';
import ministryRevenuesLogo from '@/assets/awardlogo/Ministry of Revenues.webp';
import ministryForeignAffairsLogo from '@/assets/awardlogo/Ministry of Foreign Affairs.webp';
import ministryTransportLogo from '@/assets/awardlogo/Ministry of Transport and Logistics.webp';
import ministryWaterLogo from '@/assets/awardlogo/Ministry of Water and Energy.webp';
import ministryWorksLogo from '@/assets/awardlogo/Ministry of Works and Urban Development.webp';
import ministryUrbanLogo from '@/assets/awardlogo/Ministry of Urban and Infrastructure Development.webp';
import ministryInnovationLogo from '@/assets/awardlogo/Ministry of Innovation and Technology.webp';
import ministryMinesLogo from '@/assets/awardlogo/Ministry of Mines and Petroleum.webp';
import ministryAgricultureLogo from '@/assets/awardlogo/Ministry of Agriculture.webp';
import ministryEducationLogo from '@/assets/awardlogo/Ministry of Education.webp';
import ministryLabourLogo from '@/assets/awardlogo/Ministry of Labour and Skills.webp';
import ministryWomenLogo from '@/assets/awardlogo/Ministry of Women and Social Affairs.webp';
import ministryCultureLogo from '@/assets/awardlogo/Ministry of Culture and Tourism.webp';
import airlinesLogo from '@/assets/awardlogo/ethoair.webp';
import ethioTelecomLogo from '@/assets/awardlogo/Ethio-telecom.webp';
import railwaysLogo from '@/assets/awardlogo/Ethiopian Railways Corporation.webp';
import roadsAuthorityLogo from '@/assets/awardlogo/Ethiopian Roads Authority.webp';
import commercialBankLogo from '@/assets/awardlogo/cbe1.webp';
import awashBankLogo from '@/assets/awardlogo/Awash Bank.webp';
import dashenBankLogo from '@/assets/awardlogo/Dashin Bank.webp';
import abyssiniaBankLogo from '@/assets/awardlogo/Abyssinia Bank.webp';
import hibretBankLogo from '@/assets/awardlogo/Hibret Bank.webp';
import zemenBankLogo from '@/assets/awardlogo/Zemen Bank.webp';
import globalBankLogo from '@/assets/awardlogo/Global Bank.webp';

const clients: { name: string; logo?: string }[] = [
  { name: 'Office of Prime Minister' },
  { name: 'Ministry of Finance' },
  { name: 'Ministry of Defence' },
  { name: 'Ministry of Peace', logo: ministryPeaceLogo },
  { name: 'Ministry of Justice', logo: ministryJusticeLogo },
  { name: 'Ministry of Revenues', logo: ministryRevenuesLogo },
  { name: 'Ministry of Foreign Affairs', logo: ministryForeignAffairsLogo },
  { name: 'Ministry of Trade and Regional Integration' },
  { name: 'Ministry of Transport and Logistics', logo: ministryTransportLogo },
  { name: 'Ministry of Water and Energy', logo: ministryWaterLogo },
  { name: 'Ministry of Works and Urban Development', logo: ministryWorksLogo },
  { name: 'Ministry of Urban and Infrastructure Development', logo: ministryUrbanLogo },
  { name: 'Ministry of Innovation and Technology', logo: ministryInnovationLogo },
  { name: 'Ministry of Mines and Petroleum', logo: ministryMinesLogo },
  { name: 'Ministry of Agriculture', logo: ministryAgricultureLogo },
  { name: 'Ministry of Education', logo: ministryEducationLogo },
  { name: 'Ministry of Health' },
  { name: 'Ministry of Labour and Skills', logo: ministryLabourLogo },
  { name: 'Ministry of Women and Social Affairs', logo: ministryWomenLogo },
  { name: 'Ministry of Culture and Tourism', logo: ministryCultureLogo },
  { name: 'Ethiopian Airlines', logo: airlinesLogo },
  { name: 'Ethio-telecom', logo: ethioTelecomLogo },
  { name: 'Ethiopian Railways Corporation', logo: railwaysLogo },
  { name: 'Ethiopian Roads Authority', logo: roadsAuthorityLogo },
  { name: 'Commercial Bank of Ethiopia', logo: commercialBankLogo },
  { name: 'Awash Bank', logo: awashBankLogo },
  { name: 'Dashen Bank', logo: dashenBankLogo },
  { name: 'Bank of Abyssinia', logo: abyssiniaBankLogo },
  { name: 'Hibret Bank', logo: hibretBankLogo },
  { name: 'Zemen Bank', logo: zemenBankLogo },
  { name: 'Global Bank Ethiopia', logo: globalBankLogo },
  { name: 'Amhara Bank' },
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
          key={`${client.name}-${hidden ? 'copy' : 'main'}`}
          className="client-logo-chip"
          style={{ '--client-tilt': index % 2 === 0 ? '-1deg' : '1deg' } as CSSProperties}
        >
          {client.logo ? (
            <img className="client-logo-mark" src={client.logo} alt="" aria-hidden="true" />
          ) : client.name === 'Amhara Bank' ? (
            <span className="client-logo-placeholder" aria-hidden="true"><Landmark size={20} /></span>
          ) : null}
          <span>{client.name}</span>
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
        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[linear-gradient(90deg,transparent,#ff4500_22%,#ff7a32_50%,#ff4500_78%,transparent)]" />
        <div className="relative mx-auto max-w-[900px] text-center reveal-up">
          <p className="text-[12px] font-extrabold uppercase tracking-[0.2em] text-[#ff4500]">Our Clients</p>
          <h1 className="mt-4 text-[38px] font-extrabold leading-[1.1] tracking-[-0.06em] sm:text-[58px]">Organizations We Serve</h1>
          <p className="mx-auto mt-5 max-w-[700px] text-[16px] leading-7 text-white/80">
            We are proud to work with leading public institutions, national organizations, and businesses across Ethiopia.
          </p>
        </div>
      </section>

      <section className="overflow-hidden bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 text-center sm:px-10 lg:px-12">
          <p className="section-kicker">Trusted Partnerships</p>
          <h2 className="mt-3 text-[32px] font-extrabold tracking-[-0.055em] text-[#ff4500] sm:text-[46px]">Our Clients</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[15px] leading-7 text-[#7287a1]">Organizations that trust Variety Computer for dependable technology products and professional support.</p>
          <span className="mx-auto mt-5 block h-[3px] w-[150px] rounded-full bg-[linear-gradient(90deg,transparent,#ff4500_22%,#ff7a32_50%,#ff4500_78%,transparent)]" />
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
            <span className="mx-auto mt-5 block h-[3px] w-[150px] rounded-full bg-[linear-gradient(90deg,transparent,#ff4500_22%,#ff7a32_50%,#ff4500_78%,transparent)]" />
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

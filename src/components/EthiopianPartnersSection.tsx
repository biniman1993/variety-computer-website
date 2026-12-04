import { Landmark } from 'lucide-react';
import { ETHIOPIAN_PARTNERS } from '@/lib/ethiopianPartners';

function PartnerRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ethiopian-partners-row" aria-hidden={hidden}>
      {ETHIOPIAN_PARTNERS.map((partner) => (
        <div key={`${partner.name}-${hidden ? 'copy' : 'main'}`} className="ethiopian-partner-chip">
          {partner.logo ? (
            <img className="ethiopian-partner-mark" src={partner.logo} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          ) : (
            <span className="ethiopian-partner-symbol" aria-hidden="true"><Landmark size={21} /></span>
          )}
          <span>{partner.name}</span>
        </div>
      ))}
    </div>
  );
}

export function EthiopianPartnersSection() {
  return (
    <section className="ethiopian-partners-section overflow-hidden bg-white py-16 text-[#112746] sm:py-20">
      <div className="mx-auto max-w-[1320px] px-6 text-center sm:px-10 lg:px-12">
        <div className="reveal-up">
          <h2 className="text-[32px] font-extrabold tracking-[-0.055em] sm:text-[44px]">Our Ethiopian Partners</h2>
          <span className="mx-auto mt-4 block h-[3px] w-[150px] rounded-full bg-[linear-gradient(90deg,transparent,#ff4500_22%,#ff7a32_50%,#ff4500_78%,transparent)]" />
          <p className="mx-auto mt-4 max-w-[720px] text-[15px] leading-7 text-[#7287a1]">
            We work with leading Ethiopian government institutions and public enterprises to deliver reliable technology solutions and build trusted business relationships.
          </p>
        </div>
      </div>

      <div className="brands-viewport mt-12" aria-label="Ethiopian government institutions and public enterprise partners">
        <div className="ethiopian-partners-track">
          <PartnerRow />
          <PartnerRow hidden />
        </div>
      </div>

      <p className="mt-8 px-6 text-center text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8ba0b7] sm:text-[13px] sm:tracking-[0.18em]">
        Building Ethiopia. Empowering Institutions. Delivering Technology.
      </p>
    </section>
  );
}

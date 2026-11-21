import { Building2 } from 'lucide-react';

const partners = [
  'Ethiopian Airlines',
  'Ethio Telecom',
  'Commercial Bank of Ethiopia',
  'Ethiopian Electric Power',
  'Ethiopian Electric Utility',
  'Ethiopian Shipping and Logistics',
  'Ethiopian Railway Corporation',
  'Development Bank of Ethiopia',
  'Ethiopian Insurance Corporation',
  'Ethiopian Investment Holdings',
];

function PartnerRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ethiopian-partners-row" aria-hidden={hidden}>
      {partners.map((partner) => (
        <div key={`${partner}-${hidden ? 'copy' : 'main'}`} className="ethiopian-partner-chip">
          <span className="ethiopian-partner-mark" aria-hidden="true"><Building2 size={18} strokeWidth={2.1} /></span>
          <span>{partner}</span>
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
          <p className="section-kicker">Trusted Government &amp; Institutional Partners</p>
          <h2 className="mt-2 text-[32px] font-extrabold tracking-[-0.055em] sm:text-[44px]">Our Ethiopian Partners</h2>
          <span className="mx-auto mt-4 block h-[3px] w-20 bg-[#ff4500]" />
          <p className="mx-auto mt-4 max-w-[720px] text-[15px] leading-7 text-[#7287a1]">
            We work with leading Ethiopian government institutions and public enterprises to deliver reliable technology solutions and build trusted business relationships.
          </p>
        </div>
      </div>

      <div className="brands-viewport mt-12" aria-label="Ethiopian government and institutional partners">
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

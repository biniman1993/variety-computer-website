import { Landmark } from 'lucide-react';
import airlinesLogo from '@/assets/awardlogo/ethoair.webp';
import ethioTelecomLogo from '@/assets/awardlogo/Ethio-telecom.webp';
import railwaysLogo from '@/assets/awardlogo/Ethiopian Railways Corporation.webp';
import developmentBankLogo from '@/assets/awardlogo/Development Bank of Ethiopia.webp';
import commercialBankLogo from '@/assets/awardlogo/cbe1.webp';
import awashBankLogo from '@/assets/awardlogo/Awash Bank.webp';
import dashenBankLogo from '@/assets/awardlogo/Dashin Bank.webp';
import abyssiniaBankLogo from '@/assets/awardlogo/Abyssinia Bank.webp';
import hibretBankLogo from '@/assets/awardlogo/Hibret Bank.webp';
import zemenBankLogo from '@/assets/awardlogo/Zemen Bank.webp';
import globalBankLogo from '@/assets/awardlogo/Global Bank.webp';

const partners: { name: string; logo?: string }[] = [
  { name: 'Ethiopian Airlines', logo: airlinesLogo },
  { name: 'Ethio Telecom', logo: ethioTelecomLogo },
  { name: 'Ethiopian Electric Power' },
  { name: 'Ethiopian Electric Utility' },
  { name: 'Ethiopian Shipping and Logistics' },
  { name: 'Ethiopian Railway Corporation', logo: railwaysLogo },
  { name: 'Development Bank of Ethiopia', logo: developmentBankLogo },
  { name: 'Ethiopian Insurance Corporation' },
  { name: 'Ethiopian Investment Holdings' },
  { name: 'Commercial Bank of Ethiopia', logo: commercialBankLogo },
  { name: 'Awash Bank', logo: awashBankLogo },
  { name: 'Dashen Bank', logo: dashenBankLogo },
  { name: 'Bank of Abyssinia', logo: abyssiniaBankLogo },
  { name: 'Hibret Bank', logo: hibretBankLogo },
  { name: 'Zemen Bank', logo: zemenBankLogo },
  { name: 'Global Bank Ethiopia', logo: globalBankLogo },
  { name: 'Amhara Bank' },
];

function PartnerRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ethiopian-partners-row" aria-hidden={hidden}>
      {partners.map((partner) => (
        <div key={`${partner.name}-${hidden ? 'copy' : 'main'}`} className="ethiopian-partner-chip">
          {partner.logo ? (
            <img className="ethiopian-partner-mark" src={partner.logo} alt="" aria-hidden="true" />
          ) : partner.name === 'Amhara Bank' ? (
            <span className="ethiopian-partner-symbol" aria-hidden="true"><Landmark size={21} /></span>
          ) : null}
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

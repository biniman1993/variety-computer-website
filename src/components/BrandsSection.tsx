import type { CSSProperties } from 'react';

import acerLogo from '../assets/brandslogo/Acer.webp';
import apcLogo from '../assets/brandslogo/apc.webp';
import appleLogo from '../assets/optimized/apple-logo.png';
import asusLogo from '../assets/brandslogo/asus.webp';
import brotherLogo from '../assets/brandslogo/Brother.webp';
import canonLogo from '../assets/brandslogo/Canon.webp';
import ciscoLogo from '../assets/brandslogo/Cisco.webp';
import dellLogo from '../assets/brandslogo/Dell.webp';
import epsonLogo from '../assets/brandslogo/epson.webp';
import hpLogo from '../assets/brandslogo/HP.webp';
import huaweiLogo from '../assets/brandslogo/Huawei.webp';
import lenovoLogo from '../assets/brandslogo/Lenovo.webp';
import tpLinkLogo from '../assets/brandslogo/TP-Link.webp';

const brands = [
  { name: 'HP', logo: hpLogo },
  { name: 'Lenovo', logo: lenovoLogo },
  { name: 'Dell', logo: dellLogo },
  { name: 'ASUS', logo: asusLogo },
  { name: 'Acer', logo: acerLogo },
  { name: 'Apple', logo: appleLogo },
  { name: 'Epson', logo: epsonLogo },
  { name: 'Canon', logo: canonLogo },
  { name: 'Brother', logo: brotherLogo },
  { name: 'Cisco', logo: ciscoLogo },
  { name: 'Huawei', logo: huaweiLogo },
  { name: 'TP-Link', logo: tpLinkLogo },
  { name: 'APC', logo: apcLogo },
];

function BrandRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="brands-row" aria-hidden={hidden}>
      {brands.map((brand, index) => (
        <div key={`${brand.name}-${hidden ? 'copy' : 'main'}`} className="brand-chip" style={{ '--brand-tilt': index % 2 === 0 ? '-2deg' : '2deg' } as CSSProperties}>
          <img className="brand-logo-mark" src={brand.logo} alt="" aria-hidden="true" loading="lazy" decoding="async" />
          <span>{brand.name}</span>
        </div>
      ))}
    </div>
  );
}

export function BrandsSection() {
  return (
    <section id="brands" className="brands-section overflow-hidden bg-white py-16 text-[#112746] sm:py-20">
      <div className="mx-auto max-w-[1320px] px-6 text-center sm:px-10 lg:px-12">
        <div className="reveal-up">
          <h2 className="text-[32px] font-extrabold tracking-[-0.055em] sm:text-[44px]">Our Brands</h2>
          <span className="mx-auto mt-4 block h-[3px] w-[150px] rounded-full bg-[linear-gradient(90deg,transparent,#ff4500_22%,#ff7a32_50%,#ff4500_78%,transparent)]" />
          <p className="mx-auto mt-4 max-w-[580px] text-[15px] leading-7 text-[#7287a1]">We work with the world&apos;s leading technology brands to bring you quality you can trust.</p>
        </div>
      </div>

      <div className="brands-viewport mt-12" aria-label="Technology brands">
        <div className="brands-track">
          <BrandRow />
          <BrandRow hidden />
        </div>
      </div>

      <p className="mt-8 text-center text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8ba0b7]">Quality technology. Reliable service.</p>
    </section>
  );
}

import cityAdministrationLetter from '@/assets/optimized/city-administration-letter.jpg';
import investmentLetterShowcase from '@/assets/optimized/investment-commission-showcase.jpg';
import supremeCourtLetter from '@/assets/optimized/federal-supreme-court-letter.jpg';
import investmentCommissionLetter from '@/assets/optimized/investment-commission-letter.jpg';

const appreciationLetters = [
  { organization: 'Ethiopian Investment Commission', image: investmentLetterShowcase },
  { organization: 'Addis Ababa City Administration', image: cityAdministrationLetter },
  { organization: 'Federal Supreme Court', image: supremeCourtLetter },
  { organization: 'Ethiopian Investment Commission', image: investmentCommissionLetter },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative overflow-hidden bg-[#edf5fc] px-6 py-20 text-[#12345d] sm:px-10 sm:py-24 lg:px-12">
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/8310949/pexels-photo-8310949.jpeg?auto=compress&cs=tinysrgb&h=650&w=940')] bg-cover bg-center opacity-[0.13]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(245,250,255,0.95),rgba(245,250,255,0.74),rgba(245,250,255,0.95))]" />
      <div className="relative mx-auto max-w-[1320px]">
        <div className="text-center reveal-up">
          <p className="section-kicker">Recognition for Our Work</p>
          <h2 className="mx-auto mt-3 max-w-[850px] text-[31px] font-extrabold leading-[1.12] tracking-[-0.055em] sm:text-[45px]">Letters of Appreciation</h2>
          <p className="mx-auto mt-4 max-w-[680px] text-[15px] leading-7 text-[#7287a1]">
            We value the trust of the organizations we serve. These letters recognize our work and service.
          </p>
          <span className="mx-auto mt-5 block h-[3px] w-[150px] rounded-full bg-[linear-gradient(90deg,transparent,#ff4500_22%,#ff7a32_50%,#ff4500_78%,transparent)]" />
        </div>

        <div className="mx-auto mt-12 grid max-w-[1320px] gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {appreciationLetters.map(({ organization, image }, index) => (
            <article
              key={`${organization}-${index}`}
              className="recommendation-letter-card reveal-up"
              style={{ animationDelay: `${index * 100}ms` }}
              onContextMenu={(event) => event.preventDefault()}
            >
              <div className="recommendation-letter-image">
                <img
                  src={image}
                  alt={`Watermarked letter of appreciation from ${organization}`}
                  loading="lazy"
                  decoding="async"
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
          <a href="#clients/recommendation-letters" className="inline-flex items-center justify-center rounded-full bg-[#ff4500] px-7 py-3 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(255,69,0,0.2)] transition hover:-translate-y-0.5 hover:bg-[#e63e00]">
            View All Appreciation Letters
          </a>
        </div>
      </div>
    </section>
  );
}

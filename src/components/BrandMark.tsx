import vcpLogo from '@/assets/optimized/vcp-logo.png';

export function BrandMark() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Variety Computer home">
      <img src={vcpLogo} alt="Variety Computer PLC" className="h-9 w-[54px] object-contain mix-blend-screen" />
      <span className="text-[20px] font-medium tracking-[-0.03em] text-white sm:text-[24px]">
        Variety <span className="text-[#ff4500]">Computer</span>
      </span>
    </a>
  );
}

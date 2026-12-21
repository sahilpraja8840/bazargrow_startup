import { EditorialImage } from './EditorialImage';
import { PortfolioItem } from '../types';

interface PortfolioVisualProps {
  type: PortfolioItem['visualType'];
  title: string;
  imagePath?: string;
  aspectClass?: string;
}

/**
 * Renders an art-directed photograph when available, or a quiet
 * typographic editorial plate for concept blueprints without photography.
 */
export function PortfolioVisual({
  type,
  title,
  imagePath,
  aspectClass = 'aspect-[16/10]',
}: PortfolioVisualProps) {
  if (imagePath) {
    return (
      <EditorialImage
        src={imagePath}
        alt={title}
        aspectClass={aspectClass}
        imgClassName="group-hover:scale-[1.03]"
      />
    );
  }

  const plateMeta: Record<
    PortfolioItem['visualType'],
    { bg: string; fg: string; accent: string; subtitle: string }
  > = {
    website: {
      bg: 'bg-[#10366B]',
      fg: 'text-white',
      accent: 'text-[#F28C00]',
      subtitle: 'Responsive Architecture',
    },
    gbp: {
      bg: 'bg-[#F7F8FA]',
      fg: 'text-[#10366B]',
      accent: 'text-[#C96F00]',
      subtitle: 'Local Listing Structure',
    },
    creative: {
      bg: 'bg-[#10366B]',
      fg: 'text-white',
      accent: 'text-[#F28C00]',
      subtitle: 'Monthly Creative System',
    },
    photography: {
      bg: 'bg-[#F7F8FA]',
      fg: 'text-[#10366B]',
      accent: 'text-[#C96F00]',
      subtitle: 'Editorial Shot Direction',
    },
    seo: {
      bg: 'bg-[#0B264C]',
      fg: 'text-white',
      accent: 'text-[#F28C00]',
      subtitle: 'Local Search Blueprint',
    },
  };

  const style = plateMeta[type];

  return (
    <div
      className={`relative ${aspectClass} w-full overflow-hidden ${style.bg} ${style.fg} border-b border-[#E4E7EC] p-7 sm:p-9 flex flex-col justify-between transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}
    >
      <div className="flex items-center justify-between text-[12.5px]">
        <span className={style.accent}>{style.subtitle}</span>
        <span className="opacity-60">Concept Plate</span>
      </div>

      <div className="space-y-3 max-w-sm">
        <div className="h-[2px] w-10 bg-[#F28C00]" aria-hidden="true" />
        <p className="font-display text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] leading-[1.2]">
          {title}
        </p>
      </div>
    </div>
  );
}

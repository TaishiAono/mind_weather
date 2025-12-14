interface AnswerButtonProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  position: 'left' | 'right';
}

export function AnswerButton({ label, isSelected, onClick, position }: AnswerButtonProps) {
  const leftPosition = position === 'left' ? '62px' : '201px';
  const labelLeftPosition = position === 'left' ? '86px' : '224.5px';
  
  return (
    <div className="relative">
      <button
        onClick={onClick}
        className="absolute cursor-pointer hover:opacity-80 transition-opacity"
        style={{ left: leftPosition, top: '110px', width: '48px', height: '48px' }}
      >
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 48 48">
          <circle cx="24" cy="24" fill="#D9D9D9" r="24" />
        </svg>
        {isSelected && (
          <div className="absolute inset-0 flex items-center justify-center" style={{ lineHeight: '48px' }}>
            <span className="text-[36px]" style={{ display: 'block', marginTop: '-2px' }}>
              {position === 'left' ? '😀' : '✔'}
            </span>
          </div>
        )}
      </button>
      <p
        className="absolute font-['Inter:Extra_Bold','Noto_Sans_JP:Black',sans-serif] font-extrabold h-[30px] leading-[normal] not-italic text-[18px] text-center text-white top-[65px] translate-x-[-50%] uppercase w-[64px] pointer-events-none"
        style={{ left: labelLeftPosition }}
      >
        {label}
      </p>
    </div>
  );
}
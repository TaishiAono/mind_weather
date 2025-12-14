interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  return (
    <div className="absolute h-[25px] left-[81px] overflow-clip top-[72px] w-[245px]" data-name="状態遷移">
      {Array.from({ length: totalSteps }).map((_, index) => (
        <div
          key={index}
          className={`absolute h-[3px] rounded-[1.5px] top-[9px] w-[35px] ${
            index < currentStep ? 'bg-[#02abbc]' : 'bg-[#3a5352]'
          }`}
          style={{ left: `${7 + index * 38}px` }}
        />
      ))}
    </div>
  );
}

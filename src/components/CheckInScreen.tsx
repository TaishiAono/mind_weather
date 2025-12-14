import svgPaths from "../imports/svg-qequr5beah";
import { ProgressBar } from "./ProgressBar";
import { AnswerButton } from "./AnswerButton";
import { useState } from "react";

interface Question {
  id: number;
  text: string;
  category: string;
}

const questions: Question[] = [
  { id: 1, text: "おはようございます。よく眠れましたか？", category: "カラダ" },
  { id: 2, text: "朝ごはんは食べましたか？", category: "カラダ" },
  { id: 3, text: "体調は良いですか？", category: "カラダ" },
  { id: 4, text: "気分は晴れやかですか？", category: "ココロ" },
  { id: 5, text: "やる気は出ていますか？", category: "ココロ" },
  { id: 6, text: "今日を楽しみにしていますか？", category: "ココロ" },
];

interface CheckInScreenProps {
  onClose: () => void;
}

export function CheckInScreen({ onClose }: CheckInScreenProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(boolean | null)[]>(
    Array(questions.length).fill(null)
  );

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestionIndex];

  const handleAnswer = (answer: boolean) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answer;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // 診断完了
      alert("チェックイン完了しました！");
      onClose();
    }
  };

  const handleClose = () => {
    if (confirm("チェックインを中止しますか？")) {
      onClose();
    }
  };

  return (
    <div className="bg-[#0e2022] relative w-full overflow-hidden">
      <div className="relative h-[850px] max-w-[393px] mx-auto overflow-hidden">
        {/* 次へボタン */}
        <button
          onClick={handleNext}
          disabled={currentAnswer === null}
          className={`absolute h-[72px] left-[318px] top-[736px] w-[64px] cursor-pointer transition-opacity ${
            currentAnswer === null ? 'opacity-30 cursor-not-allowed' : 'hover:opacity-80'
          }`}
        >
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 72">
            <g>
              <circle cx="31" cy="38" fill="#0CC3D5" r="28" />
              <path d={svgPaths.p1b7bdff0} fill="#F1FFFF" />
              <rect fill="#F1FFFF" height="15.05" rx="0.5" transform="rotate(-45 27.1723 28.5279)" width="1" x="27.1723" y="28.5279" />
            </g>
          </svg>
        </button>

        {/* 会話 */}
        <div className="absolute h-[67px] left-[56px] overflow-clip top-[147px] w-[325px]">
          <div className="absolute bg-[#425657] h-[60px] left-px rounded-[15px] top-[3px] w-[320px]" />
          <div className="absolute bg-[#0e2022] h-[58px] left-[2px] rounded-[15px] top-[4px] w-[318px]" />
          <p className="absolute font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal h-[15px] leading-[22px] left-[15px] not-italic text-[#f9ffff] text-[15px] top-[12px] w-[291px]">
            {currentQuestion.text}
          </p>
        </div>

        {/* 時間表示 */}
        <div className="absolute h-[18px] left-[20px] overflow-clip top-[115px] w-[160px]">
          <div className="absolute left-[2px] size-[17px] top-0">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
              <circle cx="8.5" cy="8.5" fill="#94AEAE" r="8.5" />
            </svg>
          </div>
          <div className="absolute left-[2.5px] size-[16px] top-[0.5px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
              <circle cx="8" cy="8" fill="#0E2022" r="8" />
            </svg>
          </div>
          <p className="absolute font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal h-[18px] leading-[normal] left-[32px] not-italic text-[#94aeae] text-[13px] top-0 w-[145px]">
            {new Date().toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric', weekday: 'short' })} {new Date().toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}
          </p>
          <div className="absolute bg-[#94aeae] h-[8px] left-[10px] rounded-[2px] top-px w-px" />
          <div className="absolute flex h-[3.866px] items-center justify-center left-[10px] top-[8px] w-[5.696px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[300deg]">
              <div className="bg-[#94aeae] h-[6px] rounded-[2px] w-px" />
            </div>
          </div>
        </div>

        {/* 状態表示 */}
        <div className="absolute h-[28px] left-[302px] overflow-clip top-[110px] w-[74px]">
          <p className="absolute font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] font-normal h-[17px] leading-[normal] left-px not-italic text-[#94aeae] text-[12px] top-[5px] w-[97px]">
            チェックイン
          </p>
        </div>

        {/* 状態遷移（プログレスバー） */}
        <ProgressBar currentStep={currentQuestionIndex + 1} totalSteps={6} />

        {/* やめるボタン */}
        <button
          onClick={handleClose}
          className="absolute h-[19px] left-[20px] overflow-clip top-[78px] w-[16px] cursor-pointer hover:opacity-70 transition-opacity"
        >
          <div className="absolute flex items-center justify-center left-[3px] size-[9.899px] top-[4px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[315deg]">
              <div className="bg-[#faffff] h-[13px] rounded-[3px] w-px" />
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[3px] size-[9.899px] top-[4px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
            <div className="flex-none rotate-[45deg]">
              <div className="bg-[#faffff] h-[13px] rounded-[3px] w-px" />
            </div>
          </div>
        </button>

        {/* 数値化（質問と回答） */}
        <div className="absolute h-[213px] left-[43px] overflow-clip top-[257px] w-[307px]">
          <p className="absolute font-['Inter:Extra_Bold','Noto_Sans_JP:Black',sans-serif] font-extrabold h-[23px] leading-[normal] left-[127px] not-italic text-[19px] text-white top-[18px] uppercase w-[60px]">
            {currentQuestion.category}
          </p>
          
          <AnswerButton
            label="はい"
            isSelected={currentAnswer === true}
            onClick={() => handleAnswer(true)}
            position="left"
          />
          
          <AnswerButton
            label="いいえ"
            isSelected={currentAnswer === false}
            onClick={() => handleAnswer(false)}
            position="right"
          />
        </div>
      </div>
    </div>
  );
}
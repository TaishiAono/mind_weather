import imgGeminiGeneratedImageV2Kaf7V2Kaf7V2Ka11 from "figma:asset/34e31d059422bc92d2735f8ebcfbc1c8169b7b60.png";

interface QuestDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
  isCompleted: boolean;
  questData?: {
    title: string;
    color: string;
    image?: string;
    description?: {
      objective: string[];
      reward: string;
    };
  };
}

export function QuestDetailModal({ isOpen, onClose, onComplete, isCompleted, questData }: QuestDetailModalProps) {
  if (!isOpen || !questData) return null;

  return (
    <>
      {/* オーバーレイ */}
      <div className="absolute bg-[#d9d9d9] h-[852px] left-0 opacity-70 top-0 w-full max-w-[393px] z-40" />

      {/* モーダルコンテンツ */}
      <div className="absolute left-[42px] top-[159px] z-50">
        <div className="bg-white h-[460px] rounded-[10px] w-[310px]">
          {/* 画像部分 */}
          <div className="h-[230px] rounded-t-[10px] w-[310px]" style={{ backgroundColor: questData.color }}>
            {questData.image && (
              <div className="h-[227px] w-[310px]">
                <img
                  alt={questData.title}
                  className="w-full h-full object-cover rounded-t-[10px]"
                  src={questData.image}
                />
              </div>
            )}
          </div>

          {/* タイトル */}
          <div className="flex flex-col justify-center h-[51px] text-[20px] text-center text-white -mt-[51px] relative z-10" style={{ backgroundColor: questData.color }}>
            <p>{questData.title}</p>
          </div>

          {/* 閉じるボタン */}
          <button
            onClick={onClose}
            className="absolute right-[10px] top-[10px] size-[42px] flex items-center justify-center text-[40px] text-black hover:opacity-70 transition-opacity cursor-pointer"
          >
            ×
          </button>

          {/* 説明文 */}
          <div className="px-[12.5px] pt-[40px] text-[20px] text-black text-center">
            <p className="mb-0">目的</p>
            {questData.description?.objective.map((line, index) => (
              <p key={index} className="mb-0">{line}</p>
            ))}
            <p className="mb-0">&nbsp;</p>
            <p className="mb-0">{`報酬 `}</p>
            <p>{questData.description?.reward}</p>
          </div>
        </div>

        {/* 完了/取り消しボタン */}
        <button
          onClick={onComplete}
          className="bg-white h-[50px] rounded-[16px] w-[146px] mt-[30px] mx-auto block hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-center h-full text-[32px] text-black">
            <p>{isCompleted ? "取り消し" : "完了"}</p>
          </div>
        </button>
      </div>
    </>
  );
}
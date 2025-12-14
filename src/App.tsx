import imgGeminiGeneratedImageV2Kaf7V2Kaf7V2Ka12 from "figma:asset/34e31d059422bc92d2735f8ebcfbc1c8169b7b60.png";
import imgGeminiGeneratedImage540Zmy540Zmy540Z1 from "figma:asset/4ca6f07505229ec033ed1edabb75c45d00bca6d0.png";
import imgGeminiGeneratedImageIzeb5Iizeb5Iizeb11 from "figma:asset/17d31b9facaed81c7ddf6006b869f9f980d0523e.png";
import { Home, Calendar, Settings, User } from "lucide-react";
import { QuestDetailModal } from "./components/QuestDetailModal";
import { CheckInScreen } from "./components/CheckInScreen";
import { useState, useEffect } from "react";

interface QuestCard {
  id: number;
  title: string;
  color: string;
  image?: string;
  completed?: boolean;
  description?: {
    objective: string[];
    reward: string;
  };
}

export default function App() {
  const [quests, setQuests] = useState<QuestCard[]>([
    {
      id: 1,
      title: "🛡おこもり回復ミッション",
      color: "#a14949",
      image: imgGeminiGeneratedImageV2Kaf7V2Kaf7V2Ka12,
      completed: false,
      description: {
        objective: ["HP（体力）とMP（気力）", "を全回復させる。"],
        reward: "明日への活力、穏やかな心。",
      },
    },
    { 
      id: 2, 
      title: "🌊リラックスクエスト", 
      color: "#495ea1",
      image: imgGeminiGeneratedImage540Zmy540Zmy540Z1,
      completed: false,
      description: {
        objective: ["心を落ち着かせ、", "深呼吸をして癒される。"],
        reward: "穏やかな気持ちと安らぎ。",
      },
    },
    { 
      id: 3, 
      title: "🌱マインドフルネス散歩", 
      color: "#5da149",
      image: imgGeminiGeneratedImageIzeb5Iizeb5Iizeb11,
      completed: false,
      description: {
        objective: ["自然の中を歩き、", "五感を研ぎ澄ませる。"],
        reward: "心の平穏とリフレッシュ。",
      },
    },
    { 
      id: 4, 
      title: "💜セルフケアタイム", 
      color: "#a1497d",
      image: imgGeminiGeneratedImageV2Kaf7V2Kaf7V2Ka12,
      completed: false,
      description: {
        objective: ["自分を大切にする時間を", "作り、癒しを得る。"],
        reward: "自己肯定感の向上。",
      },
    },
    { 
      id: 5, 
      title: "🎨クリエイティブ活動", 
      color: "#a1497d",
      image: imgGeminiGeneratedImage540Zmy540Zmy540Z1,
      completed: false,
      description: {
        objective: ["創造的な活動をして、", "心を表現する。"],
        reward: "自己表現と満足感。",
      },
    },
    { 
      id: 6, 
      title: "🧘‍♀️瞑想チャレンジ", 
      color: "#a1497d",
      image: imgGeminiGeneratedImageIzeb5Iizeb5Iizeb11,
      completed: false,
      description: {
        objective: ["静かに座り、", "心を整える。"],
        reward: "内なる静けさと集中力。",
      },
    },
    { 
      id: 7, 
      title: "📖読書タイム", 
      color: "#a1497d",
      image: imgGeminiGeneratedImageV2Kaf7V2Kaf7V2Ka12,
      completed: false,
      description: {
        objective: ["好きな本を読んで、", "心を豊かにする。"],
        reward: "知識と心の充実感。",
      },
    },
  ]);

  const [selectedQuest, setSelectedQuest] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  // イリエナガのメッセージリスト
  const messages = [
    "今日も一日\nがんばろう！",
    "無理せず\nゆっくりね",
    "休憩も\n大切だよ",
    "あなたは\nよくやってる！",
    "深呼吸\nしてみて",
  ];

  // 定期的にメッセージを変更
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % messages.length);
    }, 60000); // 1分ごとに変更

    return () => clearInterval(interval);
  }, [messages.length]);

  const handleEmergencyClick = () => {
    alert("緊急連絡先に接続します");
  };

  const handleQuestClick = (questId: number) => {
    setSelectedQuest(questId);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedQuest(null);
  };

  const handleQuestComplete = () => {
    if (selectedQuest !== null) {
      setQuests(quests.map(quest =>
        quest.id === selectedQuest
          ? { ...quest, completed: !quest.completed }
          : quest
      ));
      setIsModalOpen(false);
      setSelectedQuest(null);
    }
  };

  const handleCalendarClick = () => {
    setShowCheckIn(true);
  };

  const handleCheckInClose = () => {
    setShowCheckIn(false);
  };

  const selectedQuestData = quests.find(q => q.id === selectedQuest);

  if (showCheckIn) {
    return <CheckInScreen onClose={handleCheckInClose} />;
  }

  return (
    <div className="bg-[#00d5e8] relative w-full overflow-hidden">
      {/* メインコンテンツエリア */}
      <div className="relative h-[852px] max-w-[393px] mx-auto overflow-hidden">
        {/* キャラクター画像 */}
        <div className="absolute left-[40px] size-[85px] top-[150px] z-10">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              alt="キャラクター"
              className="absolute left-[-53.7%] max-w-none size-[203.7%] top-[-53.7%]"
              src={imgGeminiGeneratedImageIzeb5Iizeb5Iizeb11}
            />
          </div>
        </div>

        {/* イリエナガの吹き出し */}
        <div className="absolute left-[40px] top-[80px] z-20">
          {/* 吹き出し本体 */}
          <div className="bg-white rounded-[12px] px-3 py-2 shadow-lg relative min-w-[100px] max-w-[140px]">
            <p className="text-[14px] text-black text-center whitespace-pre-line leading-tight">
              {messages[currentMessageIndex]}
            </p>
            {/* 吹き出しの三角形 */}
            <div className="absolute left-[20px] top-[100%] w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-white"></div>
          </div>
        </div>

        {/* 診断ボタン（最近の天気からの提案） */}
        <button
          onClick={handleCalendarClick}
          className="absolute bg-[#d9d9d9] h-[32px] left-[251px] rounded-[10px] top-[159px] w-[118px] hover:bg-[#c9c9c9] transition-colors cursor-pointer flex items-center justify-center"
        >
          <p className="text-[12px] text-black">診断しに行く</p>
        </button>

        {/* メインカードエリア */}
        <div className="absolute bg-[#fafbfd] h-[673px] left-0 rounded-[16px] top-[220px] w-full max-w-[393px]">
          {/* 今日のお天気カード */}
          <div className="absolute h-[180px] left-[17px] rounded-[16px] top-[17px] w-[360px]">
            <div className="absolute bg-[#eee] h-full rounded-[16px] w-full" />
            <img
              alt="今日の天気"
              className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[16px] size-full"
              src={imgGeminiGeneratedImage540Zmy540Zmy540Z1}
            />
          </div>

          {/* クエストカード集 */}
          <div className="absolute flex gap-[6px] items-start left-[15px] overflow-x-auto overflow-y-clip top-[226px] w-[358px] pb-2 [-webkit-overflow-scrolling:touch]"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onTouchStart={(e) => e.stopPropagation()}
          >
            {quests.map((card) => (
              <div
                key={card.id}
                onClick={() => handleQuestClick(card.id)}
                className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 cursor-pointer hover:opacity-80 transition-opacity w-[85px] overflow-hidden"
              >
                <div className="[grid-area:1_/_1] bg-[#d9d9d9] h-[126px] ml-0 mt-0 rounded-[10px] w-[85px]" />
                <div
                  className="[grid-area:1_/_1] h-[63px] ml-0 mt-0 rounded-[10px] w-[85px]"
                  style={{ backgroundColor: card.color }}
                />
                {card.image && (
                  <div className="[grid-area:1_/_1] h-[62px] ml-0 mt-0 relative w-[85px] overflow-hidden rounded-t-[10px]">
                    <img
                      alt=""
                      className="absolute inset-0 object-cover pointer-events-none size-full"
                      src={card.image}
                    />
                  </div>
                )}
                {card.title && !card.completed && (
                  <div className="[grid-area:1_/_1] flex flex-col font-['Inter:Regular','Noto_Sans_JP:Regular',sans-serif] h-[63px] justify-center ml-[42.5px] mt-[94.5px] text-[12px] text-black text-center translate-x-[-50%] translate-y-[-50%] w-[85px]">
                    <p>{card.title}</p>
                  </div>
                )}
                {/* 完了オーバーレイ */}
                {card.completed && (
                  <>
                    <div className="[grid-area:1_/_1] bg-[#d9d9d9] h-[126px] ml-0 mt-0 opacity-60 rounded-[10px] w-[85px]" />
                    <div className="[grid-area:1_/_1] flex flex-col h-[126px] justify-center ml-[42.5px] mt-[63px] text-[20px] text-black text-center translate-x-[-50%] translate-y-[-50%] w-[85px]">
                      <p>完了</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>

          {/* 緊急ボタン */}
          <button
            onClick={handleEmergencyClick}
            className="absolute bg-[#e74f4f] h-[41px] left-[80px] rounded-[16px] top-[458px] w-[234px] hover:bg-[#d63f3f] transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-center h-full text-[20px] text-black">
              <p>✆緊急ボタン</p>
            </div>
          </button>
        </div>

        {/* 下部メニュー */}
        <div className="absolute bg-[#d9d9d9] h-[102px] left-0 top-[750px] w-full max-w-[393px]">
          {/* メニューアイコン背景 */}
          <div className="absolute left-[23px] size-[45px] top-0">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 45">
              <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
            </svg>
          </div>
          <div className="absolute left-[90px] size-[45px] top-0">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 45">
              <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
            </svg>
          </div>
          <div className="absolute left-[157px] size-[80px] top-[-12px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 80 80">
              <circle cx="40" cy="40" fill="white" r="40" />
            </svg>
          </div>
          <div className="absolute left-[259px] size-[45px] top-0">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 45">
              <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
            </svg>
          </div>
          <div className="absolute left-[326px] size-[45px] top-0">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 45 45">
              <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
            </svg>
          </div>

          {/* メニューアイコン */}
          <button onClick={handleCalendarClick} className="absolute left-[33px] top-[10px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity">
            <Calendar className="w-5 h-5 text-gray-700" />
          </button>
          <button className="absolute left-[100px] top-[10px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity">
            <Settings className="w-5 h-5 text-gray-700" />
          </button>
          <button className="absolute left-[177px] top-[8px] w-[40px] h-[40px] flex items-center justify-center hover:opacity-70 transition-opacity">
            <Home className="w-8 h-8 text-gray-700" />
          </button>
          <button className="absolute left-[269px] top-[10px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity">
            <User className="w-5 h-5 text-gray-700" />
          </button>
          <button className="absolute left-[336px] top-[10px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity">
            <User className="w-5 h-5 text-gray-700" />
          </button>
        </div>

        {/* クエスト詳細モーダル */}
        <QuestDetailModal
          isOpen={isModalOpen}
          onClose={handleModalClose}
          onComplete={handleQuestComplete}
          isCompleted={selectedQuestData?.completed || false}
          questData={selectedQuestData}
        />
      </div>
    </div>
  );
}
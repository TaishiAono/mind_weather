"use client";

import { useState, useEffect } from "react";
import { Home, Calendar, Settings, User } from "lucide-react";
import imgShimaenaga from "figma:asset/17d31b9facaed81c7ddf6006b869f9f980d0523e.png";
import imgQuestCamp from "figma:asset/34e31d059422bc92d2735f8ebcfbc1c8169b7b60.png";
import imgWeatherSunny from "figma:asset/622b65c8132d99f03a2fb710eca413726109f2e7.png";
import imgWeatherCloudy from "figma:asset/1b503f83937e2f9d6e527fed41f1667900a0aa1b.png";
import imgWeatherRain from "figma:asset/4ca6f07505229ec033ed1edabb75c45d00bca6d0.png";
import imgWeatherStorm from "figma:asset/0a703dd84aa6efdb088003ef25ae2d0b3b1de2ab.png";
import imgQuestExercise from "./assets/img_quest_exercise.png";
import imgQuestMeditation from "./assets/img_quest_meditation.png";


// Types
type Screen =
  | "home"
  | "diagnosis"
  | "result_reveal"
  | "quest_check";
type WeatherState = "sunny" | "cloudy" | "rainy" | "stormy";

interface DiagnosisAnswers {
  sleep: boolean | null;
  talk: boolean | null;
  anxiety: boolean | null;
  irritation: boolean | null;
  disgust: boolean | null;
  joy: boolean | null;
}

interface WeatherContent {
  emoji: string;
  status: string;
  description: string;
  character_message: string;
  encouragement_message: string;
  mission_title: string;
  mission_content: string;
  mission_tag: string;
  reward: string;
}

interface Quest {
  id: number;
  title: string;
  description: string;
  color: string;
  goal: string;
  reward: string;
  completed: boolean;
  image: string;
}


// Weather-specific content
const weatherContent: Record<WeatherState, WeatherContent> = {
  sunny: {
    emoji: "☀️",
    status: "快晴！",
    description:
      "絶好調！心も体も軽い。新しいことに挑戦できる状態。",
    character_message:
      "すごい！今日は心がピカピカだね。その調子で、ちょっとだけ新しいことをしてみない？",
    encouragement_message:
      "今日も一日、よく頑張ったね！心も体も元気いっぱいだ。",
    mission_title: "冒険の始まり",
    mission_content: "学食で一番好きなメニューを食べよう",
    mission_tag: "(食事・行動)",
    reward: "明日へのワクワク",
  },
  cloudy: {
    emoji: "☁️",
    status: "曇り",
    description:
      "ちょっとモヤモヤ？疲れが溜まり始めている。環境を変えるだけで回復できるレベル。",
    character_message:
      "おつかれさま。ちょっと空気が重たいかも？気分転換に、深呼吸して空気を入れ替えよう。",
    encouragement_message:
      "少し疲れてるね。でも大丈夫、ちょっとしたことで気分は変わるよ。",
    mission_title: "気分リセット",
    mission_content: "窓を開けて、部屋の空気を入れ替えよ",
    mission_tag: "(環境・リフレッシュ)",
    reward: "気分のリフレッシュ",
  },
  rainy: {
    emoji: "🌧️",
    status: "雨",
    description:
      "休息が必要。不安や疲れが強い。無理せず、自分を甘やかす時。",
    character_message:
      "雨が降ってきたね。いろいろ頑張りすぎちゃったかな。今日はスマホを置いて、自分を温めてあげよう。",
    encouragement_message:
      "今日はよく頑張ったね。もう十分だよ、ゆっくり休もう。",
    mission_title: "雨宿りタイム",
    mission_content: "スマホを置いて、湯船に15分浸かろう",
    mission_tag: "(休息・睡眠準備)",
    reward: "心のデトックス",
  },
  stormy: {
    emoji: "⛈️",
    status: "雷雨",
    description: "緊急モード。限界に近い。活動してはいけない。",
    character_message:
      "今は何も考えなくていいよ。嵐が過ぎるまで、安全な場所で休もう。",
    encouragement_message:
      "大変だったね。今は何もしなくていいよ、ただ休んで。",
    mission_title: "緊急シェルター",
    mission_content:
      "今日は何もしない。早めに電気消て布団に入る",
    mission_tag: "(完全休息)",
    reward: "生存と回復",
  },
};

// Optional sub-missions (3 common quests)
const initialQuests: Quest[] = [
  {
    id: 1,
    title: "【運動】",
    description: "コンビニまで歩いて、好きなものを1つ買う",
    color: "#495ea1",
    goal: "体を動かして気分をリフレッシュ",
    reward: "エネルギーアップ",
    completed: false,
    image: imgQuestExercise,
  },
  {
    id: 2,
    title: "【対人】",
    description: "友達や家族にLINEスタンプを1つ送る",
    color: "#5da149",
    goal: "人とのつながりを感じる",
    reward: "安心感",
    completed: false,
  },
  {
    id: 3,
    title: "【趣味】",
    description: "好きな音楽を1曲、目をつぶって聴く",
    color: "#a1497d",
    goal: "自分の時間を楽しむ",
    reward: "充実感",
    completed: false,
  },
  {
    id: 4,
    title: "【睡眠】",
    description: "15分だけ目を閉じて横になる",
    color: "#7a49a1",
    goal: "心と体を休める",
    reward: "回復力",
    completed: false,
  },
  {
    id: 5,
    title: "【食事】",
    description: "温かい飲み物を1杯ゆっくり飲む",
    color: "#a17249",
    goal: "自分を労わる時間を作る",
    reward: "落ち着き",
    completed: false,
  },
  {
    id: 6,
    title: "【自然】",
    description: "外に出て、空を見上げて深呼吸3回",
    color: "#49a199",
    goal: "自然とつながる",
    reward: "心の安定",
    completed: false,
  },
  {
    id: 7,
    title: "【整理】",
    description: "机の上のものを1つだけ片付ける",
    color: "#a14960",
    goal: "環境を整える",
    reward: "達成感",
    completed: false,
  },
  {
    id: 8,
    title: "【創作】",
    description: "好きな言葉や絵を1つノートに書く",
    color: "#8ea149",
    goal: "自己表現を楽しむ",
    reward: "創造性",
    completed: false,
  },
];

// Questions Configuration
const questions = [
  {
    id: "sleep",
    question: "おはようございます。よく眠れましたか？",
    category: "カラダ",
    yesEmoji: "✔",
    noEmoji: "✔",
    yesValue: false,
  },
  {
    id: "talk",
    question: "今日、誰かと「声を出して」会話しましたか？",
    category: "ココロ",
    yesEmoji: "✔",
    noEmoji: "✔",
    yesValue: false,
  },
  {
    id: "anxiety",
    question: "明日のことや将来のことで「不安」を感じますか？",
    category: "ココロ",
    yesEmoji: "✔",
    noEmoji: "✔",
    yesValue: true,
  },
  {
    id: "irritation",
    question:
      "今日、イラっとすることや思い通りにいかないことはありましたか？",
    category: "ココロ",
    yesEmoji: "✔",
    noEmoji: "✔",
    yesValue: true,
  },
  {
    id: "disgust",
    question:
      "今の自分の生活（部屋の様子など）に嫌気がさしていますか？",
    category: "ココロ",
    yesEmoji: "✔",
    noEmoji: "✔",
    yesValue: true,
  },
  {
    id: "joy",
    question:
      "今日、少しでも「楽しかった」「美味しかった」ことはありましたか？",
    category: "ココロ",
    yesEmoji: "✔",
    noEmoji: "✔",
    yesValue: true,
  },
];

// Rotating messages for Shimaenaga
const shimaenagaMessages = [
  "今日も一日お疲れさま！",
  "無理しないでね",
  "深呼吸してみる？",
  "水分補給も大事だよ",
  "たまには休憩も必要だよ",
  "頑張りすぎてない？",
  "いい天気だね",
  "今日はどんな一日だった？",
  "自分のペース大丈夫だよ",
  "ちょっと休もうか",
  "素敵一日になりますように",
  "今日も応援してるよ！",
];

// Emergency contacts
const emergencyContacts = [
  {
    name: "いのちの電話",
    number: "×××-×××-×××",
    description: "24時間対応の相談電話",
    available: "24時間"
  },
  {
    name: "よりそいホットライン",
    number: "×××-×××-×××",
    description: "どんな人のどんな悩みにも寄り添う電話",
    available: "24時間"
  }
];

// Calculate mental health score
function calculateScore(answers: DiagnosisAnswers): {
  score: number;
  weather: WeatherState;
} {
  let sadness = 0;
  let fear = 0;
  let anger = 0;
  let disgust = 0;
  let joy = 0;

  if (answers.talk === true) sadness += 40;
  if (answers.anxiety === true) fear += 50;
  if (answers.irritation === true) anger += 30;
  if (answers.disgust === true) disgust += 30;
  if (answers.joy === true) joy += 30;

  if (answers.sleep === true) {
    sadness *= 1.3;
    fear *= 1.3;
    anger *= 1.3;
    disgust *= 1.3;
  }

  const totalScore = Math.max(
    0,
    Math.round(
      sadness * 1.5 +
        anger * 1.2 +
        fear * 1.5 +
        disgust * 0.5 -
        joy * 1.0,
    ),
  );

  let weather: WeatherState = "sunny";
  if (totalScore >= 101) weather = "stormy";
  else if (totalScore >= 51) weather = "rainy";
  else if (totalScore >= 11) weather = "cloudy";
  else weather = "sunny";

  return { score: totalScore, weather };
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [weatherState, setWeatherState] =
    useState<WeatherState>("sunny");
  const [quests, setQuests] = useState<Quest[]>(initialQuests);
  const [selectedQuest, setSelectedQuest] =
    useState<Quest | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<DiagnosisAnswers>({
    sleep: null,
    talk: null,
    anxiety: null,
    irritation: null,
    disgust: null,
    joy: null,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [mainMissionCompleted, setMainMissionCompleted] = useState(false);
  const [showEmergencyAlert, setShowEmergencyAlert] = useState(false);
  const [showEmergencyConfirm, setShowEmergencyConfirm] = useState(false);

  // Rotate message every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % shimaenagaMessages.length);
    }, 60000); // 60 seconds

    return () => clearInterval(interval);
  }, []);

  const handleAnswer = (isYesButton: boolean) => {
    const question = questions[currentQuestion];
    const questionId = question.id as keyof DiagnosisAnswers;
    const answerValue = isYesButton
      ? question.yesValue
      : !question.yesValue;
    const newAnswers = {
      ...answers,
      [questionId]: answerValue,
    };
    setAnswers(newAnswers);
  };

  const handleNext = (isYesButton?: boolean) => {
    if (isYesButton !== undefined) handleAnswer(isYesButton);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const updatedAnswers = { ...answers };
      if (isYesButton !== undefined) {
        const question = questions[currentQuestion];
        updatedAnswers[question.id as keyof DiagnosisAnswers] =
          isYesButton ? question.yesValue : !question.yesValue;
      }
      const { weather } = calculateScore(updatedAnswers);
      setWeatherState(weather);
      setScreen("result_reveal");
    }
  };


  const handleResultNext = () => {
    setScreen("quest_check");
  };

  const handleStartDay = () => {
    setScreen("home");
  };

  const handleCompleteQuest = () => {
    if (selectedQuest) {
      if (selectedQuest.id === 0) {
        // メインミッション
        setMainMissionCompleted(true);
      } else {
        // サブクエスト
        setQuests(
          quests.map((q) =>
            q.id === selectedQuest.id
              ? { ...q, completed: true }
              : q,
          ),
        );
      }
      setSelectedQuest(null);
    }
  };

  const handleCancelQuest = () => {
    if (selectedQuest) {
      if (selectedQuest.id === 0) {
        // メインミッション
        setMainMissionCompleted(false);
      } else {
        // サブクエスト
        setQuests(
          quests.map((q) =>
            q.id === selectedQuest.id
              ? { ...q, completed: false }
              : q,
          ),
        );
      }
      setSelectedQuest(null);
    }
  };

  const handleEmergencyButton = () => {
    console.log("緊急ボタンがクリックされました");
    setShowEmergencyConfirm(true);
  };

  const handleConfirmEmergency = () => {
    setShowEmergencyConfirm(false);
    setShowEmergencyAlert(true);
  };

  const handleCancelEmergency = () => {
    setShowEmergencyConfirm(false);
  };

  const weatherImages = {
    sunny: imgWeatherSunny,
    cloudy: imgWeatherCloudy,
    rainy: imgWeatherRain,
    stormy: imgWeatherStorm,
  };

  // Diagnosis Screen
  if (screen === "diagnosis") {
    const question = questions[currentQuestion];
    const currentAnswer =
      answers[question.id as keyof DiagnosisAnswers];
    const now = new Date();
    const dateStr = `${now.getMonth() + 1}月${now.getDate()}日(${
      ["日", "月", "火", "水", "木", "金", "土"][now.getDay()]
    }) ${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`;

    return (
    // 🔽 追加：PC用の中央寄せラッパー
    <div className="diagnosis-screen w-full h-screen flex items-start justify-center overflow-hidden">
      <div
        className="
          relative w-[393px]
          overflow-hidden
          rounded-[16px]
          bg-[#0f2027]
        "
        style={{ 
          height: window.innerWidth >= 768 ? '852px' : '100vh',
          transform: window.innerWidth >= 768 ? 'scale(0.6)' : 'scale(1)', 
          transformOrigin: 'top center' 
        }}
      >


        <button
          className="absolute h-[19px] left-[20px] top-[78px] w-[16px] z-10"
          onClick={() => setScreen("home")}
        >
          <div className="absolute flex items-center justify-center left-[3px] size-[9.899px] top-[4px]">
            <div className="flex-none rotate-[315deg]">
              <div className="bg-[#faffff] h-[13px] rounded-[3px] w-px" />
            </div>
          </div>
          <div className="absolute flex items-center justify-center left-[3px] size-[9.899px] top-[4px]">
            <div className="flex-none rotate-[45deg]">
              <div className="bg-[#faffff] h-[13px] rounded-[3px] w-px" />
            </div>
          </div>
        </button>

        <div className="absolute h-[25px] left-[81px] top-[72px] w-[245px] opacity-0">
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <div
              key={index}
              className={`absolute h-[3px] rounded-[1.5px] top-[9px] w-[35px] ${
                index <= currentQuestion
                  ? "bg-[#02abbc]"
                  : "bg-[#3a5352]"
              }`}
              style={{ left: `${7 + index * 38}px` }}
            />
          ))}
        </div>

        <div className="absolute h-[18px] left-[20px] top-[115px] w-[160px]">
          <div className="absolute left-[2px] size-[17px] top-0">
            <svg
              className="block size-full"
              fill="none"
              viewBox="0 0 17 17"
            >
              <circle
                cx="8.5"
                cy="8.5"
                fill="#94AEAE"
                r="8.5"
              />
            </svg>
          </div>
          <div className="absolute left-[2.5px] size-[16px] top-[0.5px]">
            <svg
              className="block size-full"
              fill="none"
              viewBox="0 0 16 16"
            >
              <circle cx="8" cy="8" fill="#0E2022" r="8" />
            </svg>
          </div>
          <p className="absolute font-sans font-normal h-[18px] left-[32px] text-[#94aeae] text-[13px] top-0 w-[145px]">
            {dateStr}
          </p>
          <div className="absolute bg-[#94aeae] h-[8px] left-[10px] rounded-[2px] top-px w-px" />
          <div className="absolute flex h-[3.866px] items-center justify-center left-[10px] top-[8px] w-[5.696px]">
            <div className="flex-none rotate-[300deg]">
              <div className="bg-[#94aeae] h-[6px] rounded-[2px] w-px" />
            </div>
          </div>
        </div>

        <div className="absolute h-[28px] left-[302px] top-[110px] w-[74px]">
          <p className="absolute font-sans font-normal h-[17px] left-px text-[#94aeae] text-[12px] top-[5px] w-[97px]">
            チェックイン
          </p>
        </div>

        <div className="absolute h-[67px] left-[56px] top-[147px] w-[325px]">
          <div className="absolute bg-[#425657] h-[60px] left-px rounded-[15px] top-[3px] w-[320px]" />
          <div className="absolute bg-[#0e2022] h-[58px] left-[2px] rounded-[15px] top-[4px] w-[318px]" />
          <p className="absolute font-sans font-normal h-[15px] leading-[22px] left-[15px] text-[#f9ffff] text-[15px] top-[12px] w-[291px]">
            {question.question}
          </p>
        </div>

        <div className="absolute h-[213px] left-[43px] top-[257px] w-[307px]">
          <p className="absolute font-sans h-[23px] left-[127px] text-[19px] text-white top-[18px] uppercase w-[60px]">
            {question.category}
          </p>

          <button
            className="absolute left-[62px] size-[48px] top-[110px]"
            onClick={() => handleAnswer(true)}
          >
            <svg
              className="block size-full"
              fill="none"
              viewBox="0 0 48 48"
            >
              <circle cx="24" cy="24" fill="#D9D9D9" r="24" />
            </svg>
            {currentAnswer === question.yesValue && (
              <div className="absolute inset-0 flex items-center justify-center text-[28px]">
                {question.yesEmoji}
              </div>
            )}
          </button>

          <button
            className="absolute left-[201px] size-[48px] top-[110px]"
            onClick={() => handleAnswer(false)}
          >
            <svg
              className="block size-full"
              fill="none"
              viewBox="0 0 48 48"
            >
              <circle cx="24" cy="24" fill="#D9D9D9" r="24" />
            </svg>
            {currentAnswer === !question.yesValue && (
              <div className="absolute inset-0 flex items-center justify-center text-[28px]">
                {question.noEmoji}
              </div>
            )}
          </button>

          <p className="absolute font-sans h-[30px] left-[86px] text-[18px] text-center text-white top-[65px] translate-x-[-50%] uppercase w-[64px]">
            はい
          </p>
          <p className="absolute font-sans h-[28px] left-[224.5px] text-[18px] text-center text-white top-[62px] translate-x-[-50%] uppercase w-[77px]">
            いいえ
          </p>
        </div>

        {currentAnswer !== null && (
          <button
            className="absolute h-[72px] left-[318px] top-[736px] w-[64px]"
            onClick={handleNext}
          >
            <svg
              className="block size-full"
              fill="none"
              viewBox="0 0 64 72"
            >
              <circle cx="31" cy="38" fill="#0CC3D5" r="28" />
              <rect
                fill="#F1FFFF"
                height="15.05"
                rx="0.5"
                transform="rotate(-45 27.1723 28.5279)"
                width="1"
                x="27.1723"
                y="28.5279"
              />
              <rect
                fill="#F1FFFF"
                height="15.05"
                rx="0.5"
                transform="rotate(45 35.5279 28.5279)"
                width="1"
                x="35.5279"
                y="28.5279"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
    );
  }


  if (screen === "result_reveal") {
    const content = weatherContent[weatherState];

  return (
    <div 
      className="bg-[#00d5e8] w-full flex items-start justify-center overflow-hidden"
      style={{ height: window.innerWidth >= 768 ? '100vh' : '1100px' }}
    >
      <div className="relative w-[393px] overflow-hidden rounded-[16px]" style={{ 
        height: window.innerWidth >= 768 ? '852px' : '100vh',
        transform: window.innerWidth >= 768 ? 'scale(0.6)' : 'scale(1)', 
        transformOrigin: 'top center' 
      }}>
          <div className="absolute bg-[#fafbfd] h-[863px] left-0 rounded-[16px] top-[25px] w-[393px] pointer-events-none" />

          <div className="absolute left-[40px] size-[85px] top-[150px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                alt="Shimaenaga"
                className="absolute left-[-53.7%] max-w-none size-[203.7%] top-[-53.7%]"
                src={imgShimaenaga}
              />
            </div>
          </div>

          <div className="absolute h-[69px] left-[109px] overflow-clip top-[142px] w-[242px]">
            <div className="absolute bg-[#d9d9d9] h-[54px] left-[35px] rounded-[4px] top-[8px] w-[198px]" />
            <div className="absolute flex flex-col font-sans font-normal h-[38px] justify-center left-[136.5px] text-[32px] text-black text-center top-[36px] translate-x-[-50%] translate-y-[-50%] w-[127px]">
              <p>{content.status}</p>
            </div>
          </div>

          <div className="absolute flex flex-col font-sans font-normal h-[59px] justify-center left-[197px] text-[32px] text-black text-center top-[109.5px] translate-x-[-50%] translate-y-[-50%] w-[324px]">
            <p>今日の心の天気は...</p>
          </div>

          <div className="absolute h-[240px] left-[77px] rounded-[16px] top-[250px] w-[240px]">
            <img
              alt="Weather"
              className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[16px] size-full"
              src={weatherImages[weatherState]}
            />
          </div>

          <p className="absolute font-sans font-normal h-[20px] left-[17px] text-[20px] text-black top-[520px] w-[160px]">
            イリエさんより
          </p>
          <div className="absolute bg-[#d9d9d9] h-[70px] left-[22px] rounded-[4px] top-[555px] w-[345px]" />
          <p className="absolute font-sans font-normal h-[60px] left-[27px] text-[16px] text-black top-[562px] w-[340px]">
            {content.encouragement_message}
          </p>

          <button
            className="absolute bg-[#0CC3D5] h-[60px] left-[97px] rounded-[20px] top-[700px] w-[200px]"
            onClick={handleResultNext}
          >
            <div className="absolute flex flex-col font-sans font-normal h-[23px] justify-center left-[100px] text-[24px] text-white text-center top-[30px] translate-x-[-50%] translate-y-[-50%] w-[180px]">
              <p>次へ →</p>
            </div>
          </button>
        </div>
    </div>
    );
  }

  if (screen === "quest_check") {
    const content = weatherContent[weatherState];

    return (
      <div className="bg-[#00d5e8] w-full h-screen flex items-start justify-center overflow-hidden">
        <div className="relative w-[393px] overflow-hidden rounded-[16px]" style={{ 
          height: window.innerWidth >= 768 ? '852px' : '100vh',
          transform: window.innerWidth >= 768 ? 'scale(0.6)' : 'scale(1)', 
          transformOrigin: 'top center' 
        }}>
          <div className="absolute bg-[#fafbfd] h-[863px] left-0 rounded-[16px] top-[25px] w-[393px] pointer-events-none" />
          <div className="absolute left-[40px] size-[85px] top-[80px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                alt="Shimaenaga"
                className="absolute left-[-53.7%] max-w-none size-[203.7%] top-[-53.7%]"
                src={imgShimaenaga}
              />
            </div>
          </div>
          <div className="absolute flex flex-col font-sans font-normal h-[59px] justify-center left-[197px] text-[28px] text-black text-center top-[60px] translate-x-[-50%] translate-y-[-50%] w-[324px]">
            <p>今日のミッション</p>
          </div>
          <p className="absolute font-sans font-normal h-[20px] left-[22px] text-[20px] text-black top-[160px] w-[250px]">
            📌 メインミッション
          </p>
          <div className="absolute bg-white h-[200px] left-[22px] rounded-[10px] shadow-lg top-[195px] w-[350px]">
            <div
              className="absolute h-[100px] left-0 overflow-hidden rounded-t-[10px] top-0 w-[350px]"
              style={{ backgroundColor: "#a14949" }}
            >
              <img
                alt="Quest"
                className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-t-[10px] size-full"
                src={imgQuestCamp}
              />
            </div>
            <p className="absolute font-sans font-normal h-[30px] left-[175px] text-[20px] text-center text-white top-[120px] translate-x-[-50%] translate-y-[-50%] w-[340px]">
              🛡 {content.mission_title}
            </p>
            <p className="absolute font-sans font-normal h-[20px] left-[10px] text-[16px] text-black top-[140px] w-[330px]">
              {content.mission_content}
            </p>
            <p className="absolute font-sans font-normal h-[16px] left-[10px] text-[14px] text-gray-600 top-[168px] w-[330px]">
              報酬: {content.reward}
            </p>
          </div>

          <p className="absolute font-sans font-normal h-[20px] left-[22px] text-[18px] text-black top-[425px] w-[350px]">
            他にもこんなことができるよ
          </p>

          <div
            className="absolute left-[15px] top-[460px] w-[364px] overflow-hidden pointer-events-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
            onPointerDown={(e) => {
              const target = e.currentTarget;
              setIsDragging(false);
              setStartX(e.clientX);
              setScrollLeft(target.scrollLeft);
              target.style.cursor = 'grabbing';
              target.style.userSelect = 'none';
            }}
            onPointerMove={(e) => {
              const target = e.currentTarget;
              if (e.buttons === 0) return;
              e.preventDefault();
              e.stopPropagation();
              setIsDragging(true);
              
              const x = e.clientX;
              const walk = x - startX;
              const newScrollLeft = scrollLeft - walk;
              const maxScroll = target.scrollWidth - target.clientWidth;
              
              if (maxScroll > 0) {
                const clampedScroll = Math.max(0, Math.min(newScrollLeft, maxScroll));
                target.scrollLeft = clampedScroll;
              }
            }}
            onPointerUp={(e) => {
              const target = e.currentTarget;
              target.style.cursor = 'grab';
              target.style.userSelect = '';
              setTimeout(() => setIsDragging(false), 100);
            }}
            onPointerLeave={(e) => {
              const target = e.currentTarget;
              target.style.cursor = 'grab';
              target.style.userSelect = '';
              setTimeout(() => setIsDragging(false), 100);
            }}
            style={{ 
              touchAction: 'none',
              cursor: 'grab',
              scrollBehavior: 'auto'
            }}
          >
            <div className="flex w-max gap-2">
              {quests.map((quest) => (
                <div
                  key={quest.id}
                  className="shrink-0 w-[85px] grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative cursor-pointer"
                  onClick={(e) => {
                    if (!isDragging) {
                      setSelectedQuest(quest);
                    }
                  }}
                >
                  <div className="[grid-area:1_/_1] bg-[#d9d9d9] h-[126px] ml-0 mt-0 rounded-[10px] w-[85px]" />
                  <div
                    className="[grid-area:1_/_1] h-[63px] ml-0 mt-0 rounded-[10px] w-[85px]"
                    style={{ backgroundColor: quest.color }}
                  />
                  <div className="[grid-area:1_/_1] absolute flex flex-col font-sans font-normal h-[63px] justify-center left-[42.5px] text-[12px] text-black text-center top-[94.5px] translate-x-[-50%] translate-y-[-50%] w-[85px]">
                    <p>{quest.title}</p>
                  </div>
                  {quest.completed && (
                    <>
                      <div className="[grid-area:1_/_1] bg-[#d9d9d9] h-[126px] ml-0 mt-0 opacity-60 rounded-[10px] w-[85px]" />
                      <div className="[grid-area:1_/_1] absolute flex flex-col font-sans font-medium h-[126px] justify-center left-[42.5px] text-[20px] text-black text-center top-[63px] translate-x-[-50%] translate-y-[-50%] w-[85px]">
                        <p>完了</p>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            className="absolute bg-[#0CC3D5] h-[60px] left-[72px] rounded-[20px] top-[700px] w-[250px]"
            onClick={handleStartDay}
          >
            <div className="absolute flex flex-col font-sans font-normal h-[23px] justify-center left-[125px] text-[22px] text-white text-center top-[30px] translate-x-[-50%] translate-y-[-50%] w-[230px]">
              <p>ホームへ移動（今日を始める）</p>
            </div>
          </button> 
        </div>
      </div>
    );
  }

    const content = weatherContent[weatherState];
    
    return (
      <div className="bg-[#00d5e8] w-full h-screen flex items-start justify-center overflow-hidden">
        <div className="relative w-[393px] overflow-hidden rounded-[16px]" style={{ 
          height: window.innerWidth >= 768 ? '852px' : '1100px',
          transform: window.innerWidth >= 768 ? 'scale(0.6)' : 'scale(1)', 
          transformOrigin: 'top center' 
        }}>
          <div className="absolute left-[40px] size-[85px] top-[150px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img
                alt="Shimaenaga"
                className="absolute left-[-53.7%] max-w-none size-[203.7%] top-[-53.7%]"
                src={imgShimaenaga}
              />
            </div>
          </div>

          {/* Button label "診断画面へ" */}
          <button
            className="absolute bg-[#d9d9d9] h-[32px] left-[251px] rounded-[10px] top-[159px] w-[118px] flex items-center justify-center"
            onClick={() => {
              console.log("診断画面ボタンがクリックされました");
              setCurrentQuestion(0);
              setAnswers({
                sleep: null,
                talk: null,
                anxiety: null,
                irritation: null,
                disgust: null,
                joy: null,
              });
              console.log("screen状態 (変更前):", screen);
              setScreen("diagnosis");
              console.log("screen状態を'diagnosis'に変更しました");
            }}
          >
            <p className="font-sans font-normal text-[14px] text-black">
              診断画面へ
            </p>
          </button>

          {/* Speech bubble from Shimaenaga */}
          <div className="absolute left-[50px] top-[70px] w-[180px]">
            {/* Main bubble */}
            <div className="relative bg-white rounded-[16px] px-4 py-3 shadow-md">
              <p className="font-sans font-normal text-[13px] text-black">
                {shimaenagaMessages[messageIndex]}
              </p>
              {/* Bubble pointer (triangle) pointing down-left to Shimaenaga */}
              <div className="absolute left-[32px] bottom-[-10px] w-0 h-0 border-l-[10px] border-l-transparent border-t-[15px] border-t-white border-r-[10px] border-r-transparent" />
            </div>
          </div>

          <div className="absolute left-0 top-[220px] w-[393px] h-[673px] rounded-[16px] bg-[#fafbfd]">
            {/* Weather image */}
            <div className="absolute h-[180px] left-[17px] rounded-[16px] top-[17px] w-[360px]">
              <img
                alt="Weather"
                className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[16px] size-full"
                src={weatherImages[weatherState]}
              />
            </div>

            {/* Quest cards section */}
            <div
              className="absolute left-[15px] top-[226px] w-[364px] overflow-hidden pointer-events-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
              onPointerDown={(e) => {
                const target = e.currentTarget;
                setIsDragging(false);
                setStartX(e.clientX);
                setScrollLeft(target.scrollLeft);
                target.style.cursor = 'grabbing';
                target.style.userSelect = 'none';
              }}
              onPointerMove={(e) => {
                const target = e.currentTarget;
                if (e.buttons === 0) return;
                e.preventDefault();
                e.stopPropagation();
                setIsDragging(true);
                const x = e.clientX;
                const walk = x - startX;
                
                const newScrollLeft = scrollLeft - walk;
                const maxScroll = target.scrollWidth - target.clientWidth;
                
                // Smooth boundary handling
                target.scrollLeft = Math.max(0, Math.min(newScrollLeft, maxScroll));
              }}
              onPointerUp={(e) => {
                const target = e.currentTarget;
                target.style.cursor = 'grab';
                target.style.userSelect = '';
                setTimeout(() => setIsDragging(false), 100);
              }}
              onPointerLeave={(e) => {
                const target = e.currentTarget;
                target.style.cursor = 'grab';
                target.style.userSelect = '';
                setTimeout(() => setIsDragging(false), 100);
              }}
              style={{ 
                touchAction: 'none',
                cursor: 'grab',
                scrollBehavior: 'auto'
              }}
            >
              <div className="flex w-max gap-2">
                {/* Main mission card */}
                <div
                  className="shrink-0 w-[85px] grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative cursor-pointer"
                  onClick={(e) => {
                    if (!isDragging) {
                      setSelectedQuest({
                        id: 0,
                        title: `🛡 ${content.mission_title}`,
                        description: content.mission_content,
                        color: "#a14949",
                        goal: content.mission_tag,
                        reward: content.reward,
                        completed: mainMissionCompleted,
                      });
                    }
                  }}
                >
                  <div className="[grid-area:1_/_1] bg-[#d9d9d9] h-[126px] ml-0 mt-0 rounded-[10px] w-[85px]" />
                  <div className="[grid-area:1_/_1] bg-[#a14949] h-[63px] ml-0 mt-0 rounded-[10px] w-[85px]" />
                  <div className="[grid-area:1_/_1] h-[63px] ml-0 mt-0 overflow-hidden rounded-t-[10px] relative w-[85px]">
                    <img
                      alt="Main Quest"
                      className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
                      src={imgQuestCamp}
                    />
                  </div>
                  <div className="[grid-area:1_/_1] absolute flex flex-col font-sans font-normal h-[63px] justify-center left-[42.5px] text-[12px] text-black text-center top-[94.5px] translate-x-[-50%] translate-y-[-50%] w-[85px]">
                    <p>🛡{content.mission_title}</p>
                  </div>
                  {mainMissionCompleted && (
                    <>
                      <div className="[grid-area:1_/_1] bg-[#d9d9d9] h-[126px] ml-0 mt-0 opacity-60 rounded-[10px] w-[85px]" />
                      <div className="[grid-area:1_/_1] absolute flex flex-col font-sans font-medium h-[126px] justify-center left-[42.5px] text-[20px] text-black text-center top-[63px] translate-x-[-50%] translate-y-[-50%] w-[85px]">
                        <p>完了</p>
                      </div>
                    </>
                  )}
                </div>

                {/* Optional quest cards */}
                {quests.map((quest) => (
                  <div
                    key={quest.id}
                    className="shrink-0 w-[85px] grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative cursor-pointer"
                    onClick={(e) => {
                      if (!isDragging) {
                        setSelectedQuest(quest);
                      }
                    }}
                  >
                    <div className="[grid-area:1_/_1] bg-[#d9d9d9] h-[126px] ml-0 mt-0 rounded-[10px] w-[85px]" />
                    <div
                      className="[grid-area:1_/_1] h-[63px] ml-0 mt-0 rounded-[10px] w-[85px]"
                      style={{ backgroundColor: quest.color }}
                    />
                    <div className="[grid-area:1_/_1] absolute flex flex-col font-sans font-normal h-[63px] justify-center left-[42.5px] text-[12px] text-black text-center top-[94.5px] translate-x-[-50%] translate-y-[-50%] w-[85px]">
                      <p>{quest.title}</p>
                    </div>
                    {quest.completed && (
                      <>
                        <div className="[grid-area:1_/_1] bg-[#d9d9d9] h-[126px] ml-0 mt-0 opacity-60 rounded-[10px] w-[85px]" />
                        <div className="[grid-area:1_/_1] absolute flex flex-col font-sans font-medium h-[126px] justify-center left-[42.5px] text-[20px] text-black text-center top-[63px] translate-x-[-50%] translate-y-[-50%] w-[85px]">
                          <p>完了</p>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Emergency button */}
            <button 
              className="absolute bg-[#e74f4f] h-[41px] left-[80px] rounded-[16px] top-[458px] w-[234px] hover:bg-[#d63e3e] transition-colors"
              onClick={handleEmergencyButton}
            >
              <div className="absolute flex flex-col font-sans font-normal h-[23px] justify-center left-[117px] text-[20px] text-white text-center top-[20.5px] translate-x-[-50%] translate-y-[-50%] w-[216px]">
                <p>✆ 緊急ボタン</p>
              </div>
            </button>

            {/* Navigation bar background */}
            <div 
              className="absolute bg-[#d9d9d9] h-[102px] left-0 w-[393px]" 
              style={{ 
                top: window.innerWidth >= 768 ? '530px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '0'
              }}
            />
            <div 
              className="absolute left-[23px] size-[45px]"
              style={{ 
                top: window.innerWidth >= 768 ? '530px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '0'
              }}
            >
              <svg
                className="block size-full"
                fill="none"
                viewBox="0 0 45 45"
              >
                <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
              </svg>
            </div>
            <div 
              className="absolute left-[90px] size-[45px]"
              style={{ 
                top: window.innerWidth >= 768 ? '530px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '0'
              }}
            >
              <svg
                className="block size-full"
                fill="none"
                viewBox="0 0 45 45"
              >
                <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
              </svg>
            </div>
            <div 
              className="absolute left-[157px] size-[80px]"
              style={{ 
                top: window.innerWidth >= 768 ? '518px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '12px'
              }}
            >
              <svg
                className="block size-full"
                fill="none"
                viewBox="0 0 80 80"
              >
                <circle cx="40" cy="40" fill="white" r="40" />
              </svg>
            </div>
            <div 
              className="absolute left-[259px] size-[45px]"
              style={{ 
                top: window.innerWidth >= 768 ? '530px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '0'
              }}
            >
              <svg
                className="block size-full"
                fill="none"
                viewBox="0 0 45 45"
              >
                <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
              </svg>
            </div>
            <div 
              className="absolute left-[326px] size-[45px]"
              style={{ 
                top: window.innerWidth >= 768 ? '530px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '0'
              }}
            >
              <svg
                className="block size-full"
                fill="none"
                viewBox="0 0 45 45"
              >
                <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
              </svg>
            </div>

            {/* Menu icons */}
            <button 
              className="absolute left-[33px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity z-10"
              style={{ 
                top: window.innerWidth >= 768 ? '540px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '10px'
              }}
              onClick={() => {
                setCurrentQuestion(0);
                setAnswers({
                  sleep: null,
                  talk: null,
                  anxiety: null,
                  irritation: null,
                  disgust: null,
                  joy: null,
                });
                setScreen("diagnosis");
              }}
            >
              <Calendar className="w-5 h-5 text-gray-700" />
            </button>
            <button 
              className="absolute left-[100px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity z-10"
              style={{ 
                top: window.innerWidth >= 768 ? '540px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '10px'
              }}
            >
              <Settings className="w-5 h-5 text-gray-700" />
            </button>
            <button 
              className="absolute left-[177px] w-[40px] h-[40px] flex items-center justify-center hover:opacity-70 transition-opacity z-10"
              style={{ 
                top: window.innerWidth >= 768 ? '538px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '8px'
              }}
              onClick={() => setScreen("home")}
            >
              <Home className="w-8 h-8 text-gray-700" />
            </button>
            <button 
              className="absolute left-[269px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity z-10"
              style={{ 
                top: window.innerWidth >= 768 ? '540px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '10px'
              }}
            >
              <User className="w-5 h-5 text-gray-700" />
            </button>
            <button 
              className="absolute left-[336px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity z-10"
              style={{ 
                top: window.innerWidth >= 768 ? '540px' : 'auto',
                bottom: window.innerWidth >= 768 ? 'auto' : '10px'
              }}
            >
              <User className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {selectedQuest && (
            <div className="absolute inset-0 z-20">
              <div
                className="absolute bg-[#d9d9d9] opacity-70 inset-0"
                onClick={() => setSelectedQuest(null)}
              />

              <div className="absolute left-[42px] top-[159px] w-[310px] h-[460px]">
                <div className="absolute bg-white h-[460px] rounded-[10px] w-[310px]" />
                <div
                  className="absolute h-[230px] overflow-hidden rounded-t-[10px] w-[310px]"
                  style={{ backgroundColor: selectedQuest.color }}
                >
                  <img
                    alt="Quest"
                    className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full"
                    src={imgQuestCamp}
                  />
                </div>
                <div className="absolute flex flex-col font-sans font-normal h-[51px] justify-center left-[155px] text-[24px] text-center text-black top-[255px] translate-x-[-50%] translate-y-[-50%] w-[310px]">
                  <p>{selectedQuest.title}</p>
                </div>

                <button
                  className="absolute h-[28px] left-[280px] top-[13px] w-[23px] z-10"
                  onClick={() => setSelectedQuest(null)}
                >
                  <svg
                    className="block size-full"
                    fill="none"
                    viewBox="0 0 23 28"
                  >
                    <rect
                      fill="#D9D9D9"
                      height="22"
                      rx="4"
                      width="23"
                      y="1"
                    />
                    <rect
                      fill="black"
                      height="23"
                      rx="1.5"
                      transform="rotate(-45 2 5.12134)"
                      width="3"
                      x="2"
                      y="5.12134"
                    />
                    <rect
                      fill="black"
                      height="23"
                      rx="1.5"
                      transform="rotate(45 18.2634 3)"
                      width="3"
                      x="18.2634"
                      y="3"
                    />
                  </svg>
                </button>

                <div className="absolute flex flex-col font-sans font-normal justify-center left-[155px] text-[16px] text-black text-center top-[345px] translate-x-[-50%] translate-y-[-50%] w-[285px]">
                  <p className="mb-2">{selectedQuest.description}</p>
                  <p className="mb-0">&nbsp;</p>
                  <p className="mb-0">目的</p>
                  <p className="mb-2">{selectedQuest.goal}</p>
                  <p className="mb-0">報酬</p>
                  <p>{selectedQuest.reward}</p>
                </div>
              </div>

              <div className="absolute left-[124px] top-[649px]">
                <button
                  className="bg-white h-[50px] rounded-[16px] w-[146px] flex items-center justify-center"
                  onClick={
                    selectedQuest.completed
                      ? handleCancelQuest
                      : handleCompleteQuest
                  }
                >
                  <p className="font-sans font-normal text-[32px] text-black text-center">
                    {selectedQuest.completed ? "取り消し" : "完了"}
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Emergency Confirm Dialog */}
          {showEmergencyConfirm && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-50">
              <div className="bg-white rounded-[16px] p-6 m-4 max-w-[350px] max-h-[80vh] overflow-y-auto relative z-[10000]">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-[20px] font-bold text-red-600">🚨 緊急連絡先一覧</h2>
                  <button
                    onClick={handleCancelEmergency}
                    className="text-gray-500 hover:text-gray-700 text-[24px] font-bold"
                  >
                    ×
                  </button>
                </div>
                
                <div className="space-y-4 mb-6">
                  {emergencyContacts.map((contact, index) => (
                    <div key={index} className="border-b border-gray-200 pb-4">
                      <h3 className="font-bold text-[20px] text-black mb-2">{index + 1}. {contact.name}</h3>
                      <p className="text-[18px] text-blue-600 font-mono font-bold mb-2">📞 {contact.number}</p>
                      <p className="text-[13px] text-gray-700">📝 {contact.description}</p>
                      <p className="text-[13px] text-gray-600">🕐 {contact.available}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mb-4 p-3 bg-yellow-50 rounded-[8px] border border-yellow-200">
                  <p className="text-[13px] text-gray-800 mb-2">💡 一人で抱え込まず、専門家に相談することが大切です。</p>
                  <p className="text-[13px] text-red-600 font-bold">💡 緊急時は迷わず110番（警察）や119番（救急）に連絡してください。</p>
                </div>
                
                <button
                  onClick={handleCancelEmergency}
                  className="w-full bg-red-500 text-white py-2 rounded-[8px] hover:bg-red-600 transition-colors"
                >
                  閉じる
                </button>
              </div>
            </div>
          )}

          {/* Emergency Alert Bar */}
          {showEmergencyAlert && (
            <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black bg-opacity-50">
              <div className="bg-white rounded-[16px] p-6 m-4 max-w-[350px] max-h-[80vh] overflow-y-auto relative z-[10000]">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-[20px] font-bold text-red-600">🚨 緊急連絡先一覧</h2>
                  <button
                    onClick={() => setShowEmergencyAlert(false)}
                    className="text-gray-500 hover:text-gray-700 text-[24px] font-bold"
                  >
                    ×
                  </button>
                </div>
                
                <div className="space-y-4">
                  {emergencyContacts.map((contact, index) => (
                    <div key={index} className="border-b border-gray-200 pb-3">
                      <h3 className="font-bold text-[16px] text-black">{index + 1}. {contact.name}</h3>
                      <p className="text-[14px] text-blue-600 font-mono">📞 {contact.number}</p>
                      <p className="text-[13px] text-gray-700">📝 {contact.description}</p>
                      <p className="text-[13px] text-gray-600">🕐 {contact.available}</p>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 p-3 bg-yellow-50 rounded-[8px] border border-yellow-200">
                  <p className="text-[13px] text-gray-800 mb-2">💡 一人で抱え込まず、専門家に相談することが大切です。</p>
                  <p className="text-[13px] text-red-600 font-bold">💡 緊急時は迷わず110番（警察）や119番（救急）に連絡してください。</p>
                </div>
                
                <button
                  onClick={() => setShowEmergencyAlert(false)}
                  className="w-full mt-4 bg-red-500 text-white py-2 rounded-[8px] hover:bg-red-600 transition-colors"
                >
                  閉じる
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu Bar - Outside the container */}
        {window.innerWidth < 768 && (
          <div className="fixed bottom-0 left-0 right-0 bg-[#d9d9d9] h-[102px] flex items-center justify-center z-50">
            <div className="relative w-[393px] h-full">
              {/* Menu background circles */}
              <div className="absolute left-[23px] size-[45px] top-[28px]">
                <svg className="block size-full" fill="none" viewBox="0 0 45 45">
                  <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
                </svg>
              </div>
              <div className="absolute left-[90px] size-[45px] top-[28px]">
                <svg className="block size-full" fill="none" viewBox="0 0 45 45">
                  <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
                </svg>
              </div>
              <div className="absolute left-[157px] size-[80px] top-[16px]">
                <svg className="block size-full" fill="none" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" fill="white" r="40" />
                </svg>
              </div>
              <div className="absolute left-[259px] size-[45px] top-[28px]">
                <svg className="block size-full" fill="none" viewBox="0 0 45 45">
                  <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
                </svg>
              </div>
              <div className="absolute left-[326px] size-[45px] top-[28px]">
                <svg className="block size-full" fill="none" viewBox="0 0 45 45">
                  <circle cx="22.5" cy="22.5" fill="white" r="22.5" />
                </svg>
              </div>

              {/* Menu icons */}
              <button 
                className="absolute left-[33px] top-[38px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity z-10"
                onClick={() => {
                  setCurrentQuestion(0);
                  setAnswers({
                    sleep: null,
                    talk: null,
                    anxiety: null,
                    irritation: null,
                    disgust: null,
                    joy: null,
                  });
                  setScreen("diagnosis");
                }}
              >
                <Calendar className="w-5 h-5 text-gray-700" />
              </button>
              <button className="absolute left-[100px] top-[38px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity z-10">
                <Settings className="w-5 h-5 text-gray-700" />
              </button>
              <button 
                className="absolute left-[177px] top-[36px] w-[40px] h-[40px] flex items-center justify-center hover:opacity-70 transition-opacity z-10"
                onClick={() => setScreen("home")}
              >
                <Home className="w-8 h-8 text-gray-700" />
              </button>
              <button className="absolute left-[269px] top-[38px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity z-10">
                <User className="w-5 h-5 text-gray-700" />
              </button>
              <button className="absolute left-[336px] top-[38px] w-[25px] h-[25px] flex items-center justify-center hover:opacity-70 transition-opacity z-10">
                <User className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>
        )}
      </div>
  );
}

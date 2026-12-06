// 宣告全域變數，用來存放全螢幕背景圖檔
let bgImg;
// 宣告全域變數，用來存放中央標題圖檔
let titleImg;
// 宣告全域變數，用來存放第二關「主角走路檔」圖片
let playerWalkImg;
// 宣告全域變數，用來存放「關卡角色掉落檔」圖片（第二關掉落物＆第四關障礙物共用）
let obstacleDropImg;
// 宣告全域變數，用來存放第二關背景圖「Code_Generated_Image遊戲二檔」
let stage2BgImg;
// 宣告全域變數，用來存放第三關與第四關重複背景圖「Code_Generated_Image遊戲三檔」
let stage3BgImg;
// 宣告全域變數，用來存放角色「主角2檔」
let player2Img;
// 宣告全域變數，用來存放關主「遊戲關主檔」（包含關主1檔候選）
let gameMasterImg;
// 宣告全域變數，用來存放第四關白天背景圖「Code_Generated_Image遊戲四白天檔」
let stage4DayBgImg;
// 宣告全域變數，用來存放第四關夜晚背景圖「Code_Generated_Image遊戲四夜晚檔」
let stage4NightBgImg;
// 宣告全域變數，用來存放第四關主角三「主角3檔」
let player3Img;
// 宣告全域變數，用來存放第四關白天關主「白天遊戲關主檔」
let npc3DayImg;
// 宣告全域變數，用來存放第四關夜晚關主「夜晚模式關主檔」
let npc4NightImg;
// 宣告全域變數，用來存放第五關結算卡片底圖「Code_Generated_Image星星卡檔」
let starCardImg;

// 宣告全域變數：前四關星星卡片 PNG 圖檔（生理菜鳥 / 生理見習生 / 生理小高手）
let rookieCardImg;
let apprenticeCardImg;
let masterCardImg;

// 宣告全域變數：第五關男生卡片 PNG 圖檔（鋼鐵直男 / 貼心暖男）
let straightGuyCardImg;
let warmGuyCardImg;

// 宣告全域變數：第五關女生卡片 PNG 圖檔（你在開玩笑嗎 / 觀念有待加強 / Good）
let jokeCardImg;
let improveCardImg;
let goodCardImg;

// 宣告布林變數，記錄各張圖片是否已成功載入
let bgLoaded = false;
let titleLoaded = false;
let playerWalkLoaded = false;
let obstacleDropLoaded = false;
let stage2BgLoaded = false;
let stage3BgLoaded = false;
let player2Loaded = false;
let gameMasterLoaded = false;
let stage4DayBgLoaded = false;
let stage4NightBgLoaded = false;
let player3Loaded = false;
let npc3DayLoaded = false;
let npc4NightLoaded = false;
let starCardLoaded = false;

let rookieCardLoaded = false;
let apprenticeCardLoaded = false;
let masterCardLoaded = false;
let straightGuyCardLoaded = false;
let warmGuyCardLoaded = false;
let jokeCardLoaded = false;
let improveCardLoaded = false;
let goodCardLoaded = false;

// --- Web Audio 音效系統（叮 / 叮咚 / 登登 / 波） ---
let gameAudioCtx = null;

function ensureAudioContext() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!gameAudioCtx) {
      gameAudioCtx = new AudioCtx();
    }
    if (gameAudioCtx.state === 'suspended') {
      gameAudioCtx.resume().catch(() => {});
    }
    return gameAudioCtx;
  } catch (e) {
    return null;
  }
}

// 碰到星星：「叮」音效
function playStarDingSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1174.66, now);
    osc.frequency.exponentialRampToValueAtTime(1760.0, now + 0.08);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {}
}

// 答對題目：「叮咚」音效
function playCorrectDingDongSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const notes = [
      { freq: 1046.5, start: 0.0, dur: 0.16, peak: 0.24 },
      { freq: 1567.98, start: 0.14, dur: 0.32, peak: 0.26 }
    ];
    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.freq, now + n.start);

      gain.gain.setValueAtTime(0.001, now + n.start);
      gain.gain.linearRampToValueAtTime(n.peak, now + n.start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + n.start + n.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    }
  } catch (e) {}
}

// 碰到人偶／星星被收走／回答錯誤：「登登」音效
function playDollDengDengSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const notes = [
      { freq: 261.63, start: 0.0, dur: 0.14 },
      { freq: 196.0, start: 0.13, dur: 0.22 }
    ];
    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.freq, now + n.start);
      osc.frequency.exponentialRampToValueAtTime(n.freq * 0.92, now + n.start + n.dur);

      gain.gain.setValueAtTime(0.001, now + n.start);
      gain.gain.linearRampToValueAtTime(0.24, now + n.start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    }
  } catch (e) {}
}

// 第五關結算大星星爆炸／第二張卡片彈出：「波」音效
function playBigStarPopSound() {
  const ctx = ensureAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.065);
    osc.frequency.exponentialRampToValueAtTime(78, now + 0.26);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.3);
  } catch (e) {}
}

// --- 裝置偵測（手機 / 平板 / 桌機）與方向狀態 ---
let isMobileDevice = false;
let isTabletDevice = false;
let isTouchOrMobileOrTablet = false;
let touchLeftHeld = false;
let touchRightHeld = false;
let touchJumpLatch = false;
let touchJumpTriggerCount = 0;
let lastTouchPressFrame = -10;

let platformLeftBtn = { x: 0, y: 0, w: 0, h: 0 };
let platformRightBtn = { x: 0, y: 0, w: 0, h: 0 };
let platformJumpBtn = { x: 0, y: 0, w: 0, h: 0 };

function detectDeviceType() {
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const maxTouch = navigator.maxTouchPoints || 0;

  const isIPad =
    /iPad/i.test(ua) ||
    (platform === 'MacIntel' && maxTouch > 1);
  const isAndroidTablet =
    /Android/i.test(ua) && !/Mobile/i.test(ua);
  const isTabletUA = isIPad || isAndroidTablet || /Tablet/i.test(ua);

  const isPhoneUA =
    /iPhone|iPod|Android.*Mobile|Windows Phone|BlackBerry|BB10|IEMobile|Opera Mini/i.test(ua) &&
    !isTabletUA;

  const vw = window.innerWidth || width || 800;
  const vh = window.innerHeight || height || 600;
  const minSide = Math.min(vw, vh);
  const maxSide = Math.max(vw, vh);

  if (isTabletUA) {
    isTabletDevice = true;
    isMobileDevice = false;
  } else if (isPhoneUA) {
    isMobileDevice = true;
    isTabletDevice = false;
  } else if (maxTouch > 0 && minSide < 900) {
    if (maxSide >= 768 && minSide >= 600) {
      isTabletDevice = true;
      isMobileDevice = false;
    } else {
      isMobileDevice = true;
      isTabletDevice = false;
    }
  } else {
    isMobileDevice = false;
    isTabletDevice = false;
  }

  isTouchOrMobileOrTablet = isMobileDevice || isTabletDevice || maxTouch > 0;
}

function getViewportSize() {
  let vw = max(320, window.innerWidth || 800);
  let vh = max(320, window.innerHeight || 600);
  return { vw, vh };
}

function isPortraitOrientation() {
  const { vw, vh } = getViewportSize();
  return vh >= vw;
}

function isLandscapeOrientation() {
  const { vw, vh } = getViewportSize();
  return vw > vh;
}

function requestLandscapeFullscreenIfTablet() {
  if (!isTabletDevice || !isLandscapeOrientation()) return;
  try {
    const docEl = document.documentElement;
    if (!document.fullscreenElement && docEl && docEl.requestFullscreen) {
      docEl.requestFullscreen().catch(() => {});
    }
  } catch (e) {}
}

// 宣告物件，用來存放「遊戲開始」按鈕的座標與寬高
let startBtn = { x: 0, y: 0, w: 0, h: 0 };
// 宣告物件，用來存放「遊戲說明」按鈕的座標與寬高
let guideBtn = { x: 0, y: 0, w: 0, h: 0 };
// 宣告物件，用來存放闖關頁面上方「返回主選單」按鈕的座標與寬高
let backBtn = { x: 0, y: 0, w: 0, h: 0 };

// 宣告物件，用來存放知識補給站彈窗內「上一頁」按鈕的座標與寬高
let prevPageBtn = { x: 0, y: 0, w: 0, h: 0 };
// 宣告物件，用來存放知識補給站彈窗內「下一頁」按鈕的座標與寬高
let nextPageBtn = { x: 0, y: 0, w: 0, h: 0 };
// 宣告物件，用來存放關卡彈窗內「完成閱讀／前往下一關」主按鈕的座標與寬高
let modalActionBtn = { x: 0, y: 0, w: 0, h: 0 };
// 宣告物件，用來存放關卡彈窗內「稍後再看（關閉）」按鈕的座標與寬高
let modalCloseBtn = { x: 0, y: 0, w: 0, h: 0 };

// 宣告物件，用來存放第二關是非題彈窗的「是（O）」與「非（X）」按鈕座標與寬高
let trueAnswerBtn = { x: 0, y: 0, w: 0, h: 0 };
let falseAnswerBtn = { x: 0, y: 0, w: 0, h: 0 };

// 宣告物件，用來存放第四關是非題彈窗的「圈（○）」與「叉（✕）」按鈕座標與寬高
let stage4CircleBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage4CrossBtn = { x: 0, y: 0, w: 0, h: 0 };

// 宣告陣列，用來存放選擇題彈窗的 4 個選項按鈕座標與寬高（第三關與第四關共用）
let choiceOptionBtns = [
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 }
];

// 宣告物件，用來存放星星被扣光返回第二頁面後「返回頁面」按鈕的座標與寬高
let starDepletedReturnBtn = { x: 0, y: 0, w: 0, h: 0 };

// --- 第五關狀態變數 ---
const STAGE5_TOTAL_QUESTIONS = 10;
const STAGE5_POINTS_PER_QUESTION = 10;
let isPlayingStage5 = false;
let stage5Gender = null;
let stage5Title = '';
let stage5Queue = [];
let stage5CurrentIndex = 0;
let stage5ActiveQuestion = null;
let stage5SelectedOptionIdx = -1;
let stage5FeedbackTimer = 0;
let stage5FeedbackText = '';
let stage5FeedbackIsCorrect = false;
let stage5CompletedSummary = false;
let stage5Score = 0;
let stage5CorrectCount = 0;

// 第五關結算演出階段：
// 'stars' -> 'big_star_pop' -> 'big_star_explode' -> 'first_card' -> 'second_card'
let stage5SummaryPhase = 'stars';
let stage5SummaryTimer = 0;
let stage5SummaryStars = [];
let stage5BigStarScale = 0;
let stage5BigStarExplodeParticles = [];
let stage5FirstCardPopScale = 0;
let stage5FirstCardMoveProgress = 0;
let stage5SecondCardPopScale = 0;
let stage5SecondCardPopSoundPlayed = false;
let stage5SummaryDecorItems = [];
let stage5DownloadToastTimer = 0;
let stage5DownloadToastText = '';

// 第五關結算卡片點擊放大檢視狀態（'first' | 'second' | null）
let enlargedSummaryCardKey = null;
let stage5FirstCardHitBox = { x: 0, y: 0, w: 0, h: 0 };
let stage5SecondCardHitBox = { x: 0, y: 0, w: 0, h: 0 };

let stage5MaleBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5FemaleBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5BackToMapBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5SummaryMapBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5SummaryRetryBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5DownloadFirstCardBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5DownloadSecondCardBtn = { x: 0, y: 0, w: 0, h: 0 };
let stage5RadioOptionBtns = [
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 }
];

// 宣告布林變數，控制是否顯示首頁「遊戲說明」彈出視窗
let showGuideModal = false;
// 宣告布林變數，記錄目前是否已進入五關闖關地圖畫面（第二頁面）
let isGameStarted = false;
// 宣告布林變數，控制回到第二頁面時是否顯示「星星被扣光」提示視窗
let showStarDepletedModal = false;

// 宣告數值變數，記錄目前解鎖到的最高關卡索引（0 代表第 1 關，預設解鎖到第 1 關）
let unlockedStageIndex = 0;
// 宣告陣列，記錄 5 個關卡是否已完成通關
let completedStages = [false, false, false, false, false];
// 宣告變數，存放目前被點開查看的關卡索引（0 到 4，若為 null 代表未開啟視窗）
let selectedStageIndex = null;
// 宣告數值變數，記錄知識補給站目前所在的頁碼索引（0 代表第 1 頁，共 6 頁）
let knowledgePageIndex = 0;

// 宣告數值變數，記錄「遊戲開始」按鈕的平滑縮放比例
let startBtnScale = 1.0;
// 宣告數值變數，記錄「遊戲說明」按鈕的平滑縮放比例
let guideBtnScale = 1.0;

// 宣告陣列，存放可愛溫馨背景裝飾元素（柔光圓點、小愛心、四瓣花）
let cozyDecors = [];
// 宣告陣列，存放第二關淡粉色背景中的豐富圖案（淺粉愛心、星星、四瓣花與小圓點）
let pinkBgShapes = [];

// --- 前四關（第 2～4 關）累積星星變數 ---
let starScore = 0;
let hasEarnedStar = false;

// --- 第二關狀態變數 ---
const STAGE2_PLATFORM_H = 104;
const STAGE2_TOTAL_QUESTIONS = 5;
let isPlayingStage2 = false;
let answeredCount = 0;
let stage2QuestionQueue = [];
let lastQuestionIndex = -1;
let screenShakeTimer = 0;
let screenShakeMagnitude = 0;

let player = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  w: 88,
  h: 88,
  facing: 1,
  onGround: false,
  invulnTimer: 0
};

let fallingItems = [];
let fallSpawnTimer = 0;
let activeQuestion = null;

// --- 第三關狀態變數 ---
const STAGE3_PLATFORM_H = 108;
const STAGE3_TOTAL_QUESTIONS = 3;
let isPlayingStage3 = false;
let stage3BgScrollX = 0;
let stage3AnsweredCount = 0;
let stage3QuestionQueue = [];
let activeChoiceQuestion = null;
let chestToastTimer = 0;
let chestToastText = '';
let hasTriggeredNpcQuiz = false;
let anyChestTouched = false;
let flyingStars = [];

let stage3Player = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  w: 92,
  h: 92,
  facing: 1,
  onGround: false
};

let stage3Npc = {
  x: 0,
  y: 0,
  w: 96,
  h: 96
};

let stage3Chests = [];

// --- 第四關狀態變數 ---
const STAGE4_PLATFORM_H = 124;
const STAGE4_TOTAL_QUESTIONS = 2;
const STAGE4_AUTO_SCROLL_SPEED = 4.2;
let isPlayingStage4 = false;
let stage4BgScrollX = 0;
let stage4AnsweredCount = 0;
let stage4McqDone = false;
let stage4TfDone = false;
let activeStage4Question = null;
let stage4DropObstacles = [];
let stage4Chests = [];
let nextStage4FeatureWorldX = 0;
let obstaclesSinceLastChest = 0;
let chestSpawnIntervalObstacles = 5;
let stage4JumpKeyLatch = false;

let stage4Player = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  w: 92,
  h: 92,
  facing: 1,
  onGround: false,
  jumpsUsed: 0,
  maxJumps: 2,
  invulnTimer: 0
};

// 第五關｜男生測驗題目（生理期男友求生指南｜情境測驗，共 10 題，選項依 A、B、C 排列）
const stage5MaleQuestions = [
  {
    q: '第 1 題｜女友生理期時出現腹部不適，男友可以怎麼做？',
    options: [
      'A. 使用溫熱敷袋幫助熱敷腹部',
      'B. 叫女友多喝熱水',
      'C. 叫女友忍耐一下就好'
    ],
    answerIndex: 0
  },
  {
    q: '第 2 題｜女友生理期時感到疲倦，男友可以怎麼做？',
    options: [
      'A. 要求女友照常活動',
      'B. 提醒女友適度休息',
      'C. 不理會女友的狀況'
    ],
    answerIndex: 1
  },
  {
    q: '第 3 題｜女友生理期時心情不太好，男友應該怎麼做？',
    options: [
      'A. 認為女友在無理取鬧',
      'B. 跟女友爭論',
      'C. 耐心傾聽並給予理解'
    ],
    answerIndex: 2
  },
  {
    q: '第 4 題｜女友生理期突然發現褲子沾到經血，男友應該怎麼做？',
    options: [
      'A. 大聲提醒大家',
      'B. 偷偷嘲笑女友',
      'C. 低調提醒並協助處理'
    ],
    answerIndex: 2
  },
  {
    q: '第 5 題｜女友表示衛生棉快用完了，男友可以怎麼做？',
    options: [
      'A. 主動詢問需要的款式並幫忙購買',
      'B. 叫女友自己想辦法',
      'C. 覺得這是女生自己的事'
    ],
    answerIndex: 0
  },
  {
    q: '第 6 題｜女友生理期時想吃東西，男友應該怎麼做？',
    options: [
      'A. 禁止女友吃甜食',
      'B. 詢問女友想吃什麼，並協助準備',
      'C. 不讓女友吃任何零食'
    ],
    answerIndex: 1
  },
  {
    q: '第 7 題｜女友經痛嚴重，甚至影響日常生活，男友應該怎麼做？',
    options: [
      'A. 叫女友忍耐到生理期結束',
      'B. 認為每個女生都會經痛，不需要處理',
      'C. 建議女友尋求醫療專業人員協助'
    ],
    answerIndex: 2
  },
  {
    q: '第 8 題｜女友生理期時不想出門約會，男友應該怎麼做？',
    options: [
      'A. 尊重女友的意願，改成在家休息',
      'B. 生氣並責怪女友',
      'C. 堅持一定要出門'
    ],
    answerIndex: 0
  },
  {
    q: '第 9 題｜女友生理期時感到不舒服，男友應該怎麼做？',
    options: [
      'A. 一直詢問是不是很痛',
      'B. 主動關心女友的狀況，詢問需要什麼幫助',
      'C. 假裝沒有發現'
    ],
    answerIndex: 1
  },
  {
    q: '第 10 題｜女友生理期時，男友最重要的態度是什麼？',
    options: [
      'A. 覺得生理期是女生自己的事',
      'B. 只要買昂貴的禮物就好',
      'C. 主動關心、尊重需求並給予支持'
    ],
    answerIndex: 2
  }
];

// 第五關｜女生測驗題目（生理期照護知識測驗，共 10 題，選項依 A、B、C 排列）
const stage5FemaleQuestions = [
  {
    q: '第 1 題｜生理期時若出現腹部不適，以下哪種方式可能有幫助？',
    options: [
      'A. 使用溫熱敷袋熱敷腹部',
      'B. 劇烈運動',
      'C. 長時間忍耐不休息'
    ],
    answerIndex: 0
  },
  {
    q: '第 2 題｜生理期期間感到疲倦時，適合怎麼做？',
    options: [
      'A. 強迫自己維持高強度活動',
      'B. 適度休息並補充水分',
      'C. 減少所有飲食'
    ],
    answerIndex: 1
  },
  {
    q: '第 3 題｜以下哪一項是常見的生理期用品？',
    options: [
      'A. OK 繃',
      'B. 衛生棉',
      'C. 眼藥水'
    ],
    answerIndex: 1
  },
  {
    q: '第 4 題｜當身邊的人經痛時，以下哪種協助比較適當？',
    options: [
      'A. 忽略對方的不舒服',
      'B. 要求對方忍耐',
      'C. 詢問是否需要熱敷或休息'
    ],
    answerIndex: 2
  },
  {
    q: '第 5 題｜生理期期間，以下哪種行為比較適當？',
    options: [
      'A. 注意個人清潔並定期更換衛生用品',
      'B. 長時間不更換衛生用品',
      'C. 完全不需要注意清潔'
    ],
    answerIndex: 0
  },
  {
    q: '第 6 題｜如果生理期疼痛嚴重到影響日常生活，應該怎麼做？',
    options: [
      'A. 完全不理會',
      'B. 尋求醫療專業人員協助',
      'C. 持續忍耐直到結束'
    ],
    answerIndex: 1
  },
  {
    q: '第 7 題｜生理期期間，以下哪種飲食觀念比較正確？',
    options: [
      'A. 所有冰冷食物都絕對不能吃',
      'B. 只能喝熱水',
      'C. 維持均衡飲食，依照個人身體狀況選擇食物'
    ],
    answerIndex: 2
  },
  {
    q: '第 8 題｜當身邊的人生理期不舒服、不想外出時，適合怎麼做？',
    options: [
      'A. 尊重對方的意願，調整活動安排',
      'B. 堅持原本的行程',
      'C. 認為對方故意取消約定'
    ],
    answerIndex: 0
  },
  {
    q: '第 9 題｜以下哪一種方式有助於了解生理期相關知識？',
    options: [
      'A. 只依照網路謠言判斷',
      'B. 參考可信賴的醫療衛教資訊',
      'C. 完全不需要了解'
    ],
    answerIndex: 1
  },
  {
    q: '第 10 題｜當身邊的人遇到生理期用品不足的情況，可以怎麼協助？',
    options: [
      'A. 認為這是個人問題',
      'B. 不予理會',
      'C. 協助購買或提供所需用品'
    ],
    answerIndex: 2
  }
];

// 依據知識補給站第 1～3 頁內容設計第二關是非題題庫（共 7 題）
const stage2Questions = [
  {
    q: '成熟女性的月經週期多半落在 21～35 天之間，每次持續約 3～7 天都算正常範圍。',
    answer: true
  },
  {
    q: '每個人月經週期完全一樣，只要偶爾因為壓力或作息改變提前或延後幾天就是不正常。',
    answer: false
  },
  {
    q: '下腹悶痛、疲倦嗜睡、情緒敏感或胸部脹痛都是常見的生理期症狀。',
    answer: true
  },
  {
    q: '生理期期間建議多攝取高纖維蔬果、蛋白質與鐵質食物，並避免過量咖啡因與冰冷飲品。',
    answer: true
  },
  {
    q: '月經來時吃冰飲、辛辣或油炸食物，主要是因為經期身體較敏感，容易放大不適感。',
    answer: true
  },
  {
    q: '生理期時只要完全不吃冰與油炸，就絕對不會有任何不適感。',
    answer: false
  },
  {
    q: '生理期期間若出現腸胃不適、頭痛或長痘痘，也都屬於可能出現的常見症狀之一。',
    answer: true
  }
];

// 依據「知識補給站第四頁內容：衛生棉種類：日用與夜用」設計第三關選擇題（共 3 題）
const stage3ChoiceQuestions = [
  {
    q: '根據知識補給站第四頁，生理期常用的衛生棉主要分為哪兩種？',
    options: [
      '日用與夜用',
      '運動用與游泳用',
      '晨間用與午休用',
      '涼感用與暖宮用'
    ],
    answerIndex: 0
  },
  {
    q: '根據知識補給站第四頁，日用衛生棉的特點是什麼？',
    options: [
      '專門在睡覺時使用',
      '最常見，通常較薄且便於日常活動',
      '吸收力最弱只能用半小時',
      '只能搭配護墊一起使用'
    ],
    answerIndex: 1
  },
  {
    q: '根據知識補給站第四頁，夜用衛生棉的設計特點與用途為何？',
    options: [
      '較短且薄，適合白天逛街',
      '只能當作護墊使用',
      '設計上較長且吸收力強，適合夜間提供更好保護、避免漏出',
      '與日用衛生棉完全相同沒有差別'
    ],
    answerIndex: 2
  }
];

// 依據知識補給站第六頁「月經的常見稱呼」設計第四關選擇題（第 1 題）
const stage4ChoiceQuestion = {
  q: '根據知識補給站第六頁「月經的常見稱呼」，下列哪一組都屬於月經的常見稱呼？',
  options: [
    'MC、好朋友來、大姨媽',
    '太陽公公、小星星、彩虹糖',
    '午茶時間、週末派對、露營日',
    '晨跑日、期中考、大掃除'
  ],
  answerIndex: 0
};

// 依據知識補給站第六頁「月經的常見稱呼」設計第四關圈叉是非題（第 2 題）
const stage4CircleCrossQuestion = {
  q: '根據知識補給站第六頁，「那個來」、「親戚」與「例假」也都是用來稱呼月經的常見說法之一。',
  answer: true
};

// 第一關「知識補給站」的分頁內容（共 6 頁，皆置中且不分段）
const knowledgePages = [
  {
    heading: '月經週期與規律性',
    body:
      '一般來說，成熟女性的月經週期多半落在 21～35 天 之間，每次月經持續約 3～7 天 都算在正常範圍內。所以平均一個月左右會來一次，而且如果每個月的間隔差不多，其實就算規律。每個人的週期本來就不一樣，也可能因為壓力變大、作息不規律、環境改變或生病，偶爾提前或延後幾天。'
  },
  {
    heading: '常見症狀與日常飲食建議',
    body:
      '常見症狀為下腹悶痛或經痛、疲倦嗜睡與注意力下降、情緒敏感或煩躁、胸部脹痛或水腫、腸胃不適、頭痛或長痘痘。生理期期間建議攝取高纖維蔬果、蛋白質、鐵質食物，補充能量與血液生成，避免過量咖啡因、冰冷飲品及高鹽高糖食物，以減少不適。'
  },
  {
    heading: '經期飲食提醒與原因補充',
    body:
      '月經來不能吃冰飲、冰品、生冷料理、辛辣、重口味食物、油炸、高油脂食物。補充：這些東西不是「吃了就出事」，而是在經期本來就比較敏感的狀態下，容易讓不適感被放大。'
  },
  {
    heading: '衛生棉種類：日用與夜用',
    body:
      '生理期時會使用到衛生棉，分為日用與夜用，日用衛生棉是最常見的類型，適合日常使用。它們通常較薄，設計上便於日常活動。夜用衛生棉設計上較長且吸收力強，適合在夜間使用，能提供更好的保護，避免漏出。'
  },
  {
    heading: '女生月經來怎麼辦？男生可以怎麼做',
    body:
      '女生月經來怎麼辦？男生可以怎麼做？可以提前紀錄與準備，像是暖暖包、熱水袋或電熱毯、熱飲、止痛藥、衛生棉或護墊、她喜歡的零食、小點心也可以幫忙處理日常事務，要細心千萬不要叫女友多喝熱水！！'
  },
  {
    heading: '月經的常見稱呼',
    body:
      '月經的稱呼 有MC、好朋友來、那個來、大姨媽、親戚、例假...等都是用來稱呼月經'
  }
];

// 定義總共 5 個闖關
const stages = [
  {
    title: '第一關：知識補給站',
    shortLabel: '知識補給站',
    iconType: 'brain',
    desc: '一起翻頁認識生理期小知識吧！',
    actionLabel: '完成閱讀，進入第二關 →'
  },
  {
    title: '第二關：生理期挑戰題',
    shortLabel: '生理期挑戰題',
    iconType: 'calendar',
    desc: '控制主角碰到星星回答 5 題是非題，閃避人偶以免扣星星！',
    actionLabel: '進入第二關作答 →'
  },
  {
    title: '第三關：衛生棉知識題',
    shortLabel: '衛生棉知識題',
    iconType: 'pad',
    desc: '在重複的背景中控制「主角2檔」左右移動與往上跳，二選一大星星只能碰一個，並靠近「遊戲關主檔」完成 3 題選擇題（每次作答選項順序皆會打亂）！',
    actionLabel: '進入第三關作答 →'
  },
  {
    title: '第四關：生理期的稱呼',
    shortLabel: '生理期的稱呼',
    iconType: 'heart',
    desc: '畫面自動前進，上鍵按兩下可二段跳更高，閃避不固定間距與疊加的障礙物，並前往遠處的「關主1檔」完成 2 題作答（每次作答選項順序皆會打亂，星星累積至本關結束）！',
    actionLabel: '進入第四關作答 →'
  },
  {
    title: '第五關：男女測驗題',
    shortLabel: '男女測驗題',
    iconType: 'qa',
    desc: '本關採獨立分數計算（一題 10 分，共 10 題滿分 100 分），選擇性別後作答，結束後進入全螢幕淺粉紅結算畫面，展開星星、大星星爆炸與雙卡片！',
    actionLabel: '進入第五關測驗 →'
  }
];

// 存放每一關在畫面上的即時中心座標與尺寸
let stageNodes = [
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 },
  { x: 0, y: 0, w: 0, h: 0 }
];

// 候選圖檔清單
const bgCandidates = [
  'Code_Generated_Image背景圖.jpg',
  'Code_Generated_Image背景圖.png',
  '生理期初始背景圖.png',
  '生理期初始背景圖.jpg',
  'Code_Generated_Image.jpg',
  'Code_Generated_Image.png'
];

const titleCandidates = [
  '生理期解憂室去背.png',
  '生理期解憂室去背.jpg',
  '生理期解憂室去背檔.png',
  '生理期解憂室去背檔.jpg'
];

const playerWalkCandidates = [
  '主角走路.png',
  '主角走路.jpg',
  '主角走路檔.png',
  '主角走路檔.jpg',
  '主角/主角走路.png',
  '主角/主角走路.jpg'
];

const obstacleDropCandidates = [
  '關卡角色掉落.png',
  '關卡角色掉落.jpg',
  '關卡角色掉落檔.png',
  '關卡角色掉落檔.jpg'
];

const stage2BgCandidates = [
  'Code_Generated_Image遊戲二.png',
  'Code_Generated_Image遊戲二.jpg',
  'Code_Generated_Image遊戲二檔.png',
  'Code_Generated_Image遊戲二檔.jpg'
];

const stage3BgCandidates = [
  'Code_Generated_Image遊戲三.png',
  'Code_Generated_Image遊戲三.jpg',
  'Code_Generated_Image遊戲三檔.png',
  'Code_Generated_Image遊戲三檔.jpg'
];

const player2Candidates = [
  '主角2.png',
  '主角2.jpg',
  '主角2檔.png',
  '主角2檔.jpg',
  '主角/主角2.png',
  '主角/主角2.jpg'
];

const gameMasterCandidates = [
  '關主1.png',
  '關主1.jpg',
  '遊戲關主.png',
  '遊戲關主.jpg',
  '關主1檔.png',
  '關主1檔.jpg',
  '遊戲關主檔.png',
  '遊戲關主檔.jpg'
];

const stage4DayBgCandidates = [
  'Code_Generated_Image遊戲四白天檔.png',
  'Code_Generated_Image遊戲四白天檔.jpg',
  '遊戲四白天檔.png',
  '遊戲四白天檔.jpg'
];

const stage4NightBgCandidates = [
  'Code_Generated_Image遊戲四夜晚檔.png',
  'Code_Generated_Image遊戲四夜晚檔.jpg',
  '遊戲四夜晚檔.png',
  '遊戲四夜晚檔.jpg'
];

const player3Candidates = [
  '主角3.png',
  '主角3.jpg',
  '主角3檔.png',
  '主角3檔.jpg',
  '主角/主角3.png',
  '主角/主角3.jpg'
];

const npc3DayCandidates = [
  '白天遊戲關主檔.png',
  '白天遊戲關主檔.jpg',
  '關主三.png',
  '關主三.jpg'
];

const npc4NightCandidates = [
  '夜晚模式關主檔.png',
  '夜晚模式關主檔.jpg',
  '關主四.png',
  '關主四.jpg'
];

const starCardCandidates = [
  'Code_Generated_Image星星卡檔.png',
  'Code_Generated_Image星星卡檔.jpg',
  '星星卡檔.png',
  '星星卡檔.jpg'
];

// 前四關獲得星星對應之卡片 PNG 候選清單（生理菜鳥 / 生理見習生 / 生理小高手）
const rookieCardCandidates = [
  '生理菜鳥.png',
  '生理菜鳥.jpg',
  '三張卡片_PNG/生理菜鳥.png',
  '三張卡片_PNG/生理菜鳥.jpg',
  '生理菜鳥檔.png',
  '生理菜鳥檔.jpg'
];

const apprenticeCardCandidates = [
  '生理見習生.png',
  '生理見習生.jpg',
  '三張卡片_PNG/生理見習生.png',
  '三張卡片_PNG/生理見習生.jpg',
  '生理見習生檔.png',
  '生理見習生檔.jpg'
];

const masterCardCandidates = [
  '生理小高手.png',
  '生理小高手.jpg',
  '三張卡片_PNG/生理小高手.png',
  '三張卡片_PNG/生理小高手.jpg',
  '生理小高手檔.png',
  '生理小高手檔.jpg'
];

// 第五關男生測驗獲得之卡片 PNG 候選清單（鋼鐵直男 / 貼心暖男）
const straightGuyCardCandidates = [
  '鋼鐵直男.png',
  '鋼鐵直男.jpg',
  '兩張卡片_PNG/鋼鐵直男.png',
  '兩張卡片_PNG/鋼鐵直男.jpg',
  '三張卡片_PNG/鋼鐵直男.png',
  '三張卡片_PNG/鋼鐵直男.jpg',
  '鋼鐵直男檔.png',
  '鋼鐵直男檔.jpg'
];

const warmGuyCardCandidates = [
  '貼心暖男.png',
  '貼心暖男.jpg',
  '兩張卡片_PNG/貼心暖男.png',
  '兩張卡片_PNG/貼心暖男.jpg',
  '三張卡片_PNG/貼心暖男.png',
  '三張卡片_PNG/貼心暖男.jpg',
  '貼心暖男檔.png',
  '貼心暖男檔.jpg'
];

// 第五關女生測驗獲得之卡片 PNG 候選清單（你在開玩笑嗎 / 觀念有待加強 / Good）
const jokeCardCandidates = [
  '你在開玩笑嗎.png',
  '你在開玩笑嗎.jpg',
  '三張卡片_PNG/你在開玩笑嗎.png',
  '三張卡片_PNG/你在開玩笑嗎.jpg',
  '兩張卡片_PNG/你在開玩笑嗎.png',
  '兩張卡片_PNG/你在開玩笑嗎.jpg',
  '你在開玩笑嗎檔.png',
  '你在開玩笑嗎檔.jpg'
];

const improveCardCandidates = [
  '觀念有待加強.png',
  '觀念有待加強.jpg',
  '三張卡片_PNG/觀念有待加強.png',
  '三張卡片_PNG/觀念有待加強.jpg',
  '兩張卡片_PNG/觀念有待加強.png',
  '兩張卡片_PNG/觀念有待加強.jpg',
  '觀念有待加強檔.png',
  '觀念有待加強檔.jpg'
];

const goodCardCandidates = [
  'Good.png',
  'Good.jpg',
  'good.png',
  'good.jpg',
  '三張卡片_PNG/Good.png',
  '三張卡片_PNG/Good.jpg',
  '兩張卡片_PNG/Good.png',
  '兩張卡片_PNG/Good.jpg',
  'Good檔.png',
  'Good檔.jpg'
];

// 自訂輔助函式：將選項打亂並重新依序加上 A、B、C、D 標籤，同時回傳新的正確選項索引
function buildShuffledLabeledOptions(rawOptions, originalAnswerIndex) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const stripPrefix = (str) => String(str).replace(/^[A-Fa-f][\.．、\s]+/, '').trim();

  const correctCleanText = stripPrefix(rawOptions[originalAnswerIndex]);
  const pool = rawOptions.map((opt) => stripPrefix(opt));

  for (let i = pool.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    let tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }

  let newAnswerIndex = 0;
  const labeledOptions = pool.map((cleanText, idx) => {
    if (cleanText === correctCleanText) {
      newAnswerIndex = idx;
    }
    let prefix = letters[idx] || String(idx + 1);
    return prefix + '. ' + cleanText;
  });

  return {
    options: labeledOptions,
    answerIndex: newAnswerIndex
  };
}

// 自訂函式：安全移除圖片中的純黑或接近純黑底色
function removeNearBlackBackground(img, threshold = 14) {
  try {
    if (!img || img.width <= 0 || img.height <= 0) return;
    img.loadPixels();
    if (!img.pixels || img.pixels.length === 0) return;
    for (let i = 0; i < img.pixels.length; i += 4) {
      let r = img.pixels[i];
      let g = img.pixels[i + 1];
      let b = img.pixels[i + 2];
      if (r <= threshold && g <= threshold && b <= threshold) {
        img.pixels[i + 3] = 0;
      }
    }
    img.updatePixels();
  } catch (err) {}
}

// 自訂函式：安全移除四角單一實心底色
function removeCornerSolidBackground(img, tolerance = 18) {
  try {
    if (!img || img.width < 2 || img.height < 2) return;
    img.loadPixels();
    if (!img.pixels || img.pixels.length === 0) return;

    let bgR = img.pixels[0];
    let bgG = img.pixels[1];
    let bgB = img.pixels[2];

    let trIdx = (img.width - 1) * 4;
    let trDist = dist(bgR, bgG, bgB, img.pixels[trIdx], img.pixels[trIdx + 1], img.pixels[trIdx + 2]);
    if (trDist > tolerance) {
      img.updatePixels();
      return;
    }

    for (let i = 0; i < img.pixels.length; i += 4) {
      let r = img.pixels[i];
      let g = img.pixels[i + 1];
      let b = img.pixels[i + 2];
      let d = dist(r, g, b, bgR, bgG, bgB);
      if (d <= tolerance) {
        img.pixels[i + 3] = 0;
      }
    }
    img.updatePixels();
  } catch (err) {}
}

// 自訂輔助函式：依序嘗試載入候選圖片清單中的第一個可用圖檔
function loadFromCandidates(list, index, onSuccess, onAllFailed) {
  if (!Array.isArray(list) || index >= list.length) {
    onAllFailed();
    return;
  }
  const fileName = list[index];
  loadImage(
    fileName,
    (loadedImg) => {
      if (loadedImg && loadedImg.width > 0 && loadedImg.height > 0) {
        onSuccess(loadedImg, fileName);
      } else {
        loadFromCandidates(list, index + 1, onSuccess, onAllFailed);
      }
    },
    () => {
      loadFromCandidates(list, index + 1, onSuccess, onAllFailed);
    }
  );
}

// 自訂輔助函式：計算單行文字在不超出 maxW 情況下的最適字級
function getFittedSingleLineSize(txt, maxW, preferredSize, minSize = 10) {
  let s = preferredSize;
  push();
  textStyle(BOLD);
  while (s > minSize) {
    textSize(s);
    if (textWidth(String(txt)) <= maxW) {
      break;
    }
    s -= 0.5;
  }
  pop();
  return s;
}

// 自訂函式：將指定獎勵卡片渲染並下載為 PNG 檔案
function downloadRewardCardPng(spec, badgeTitle, subtitleText, filePrefix) {
  try {
    const outW = 640;
    const outH = 820;
    const pg = createGraphics(outW, outH);
    pg.textAlign(CENTER, CENTER);
    pg.rectMode(CENTER);
    pg.imageMode(CENTER);

    const grad = pg.drawingContext.createLinearGradient(0, 0, 0, outH);
    grad.addColorStop(0, '#fff2f6');
    grad.addColorStop(0.55, '#ffe3ed');
    grad.addColorStop(1, '#ffd4e4');
    pg.drawingContext.fillStyle = grad;
    pg.noStroke();
    pg.rect(outW / 2, outH / 2, outW, outH);

    pg.stroke(214, 118, 138);
    pg.strokeWeight(5);
    pg.fill(255, 251, 248);
    pg.rect(outW / 2, outH / 2, outW - 44, outH - 44, 36);

    pg.noStroke();
    pg.fill(178, 58, 86);
    pg.textSize(28);
    pg.textStyle(BOLD);
    pg.text(badgeTitle, outW / 2, 86);

    pg.fill(138, 72, 86);
    pg.textSize(19);
    pg.textStyle(NORMAL);
    pg.text(subtitleText, outW / 2, 126);

    if (spec.img && spec.img.width > 0 && spec.img.height > 0) {
      let maxImgW = outW - 110;
      let maxImgH = outH - 230;
      let ratio = min(maxImgW / spec.img.width, maxImgH / spec.img.height);
      let drawW = spec.img.width * ratio;
      let drawH = spec.img.height * ratio;
      pg.image(spec.img, outW / 2, 156 + maxImgH / 2, drawW, drawH);
    } else {
      pg.stroke(spec.accentColor);
      pg.strokeWeight(4);
      pg.fill(spec.bgTint);
      pg.rect(outW / 2, 460, outW - 120, 420, 28);

      pg.noStroke();
      pg.fill(194, 52, 84);
      pg.textSize(42);
      pg.textStyle(BOLD);
      pg.text('【' + spec.label + '】', outW / 2, 420);

      pg.fill(112, 66, 76);
      pg.textSize(22);
      pg.textStyle(NORMAL);
      pg.text(spec.rangeText, outW / 2, 495);
    }

    const cleanName = (filePrefix || spec.label || 'reward_card')
      .replace(/[\\/:*?"<>|\s]+/g, '_');
    saveCanvas(pg, cleanName + '_卡片', 'png');
    pg.remove();

    stage5DownloadToastText = '已下載「' + spec.label + '」卡片 PNG！';
    stage5DownloadToastTimer = 110;
  } catch (e) {
    stage5DownloadToastText = '下載卡片時發生問題，請再試一次';
    stage5DownloadToastTimer = 110;
  }
}

// p5.js 預載入函式
function preload() {
  loadFromCandidates(bgCandidates, 0, (img) => { bgImg = img; bgLoaded = true; }, () => { bgLoaded = false; });

  loadFromCandidates(
    titleCandidates,
    0,
    (img) => {
      removeNearBlackBackground(img, 24);
      titleImg = img;
      titleLoaded = true;
    },
    () => { titleLoaded = false; }
  );

  loadFromCandidates(
    playerWalkCandidates,
    0,
    (img) => {
      removeNearBlackBackground(img, 12);
      removeCornerSolidBackground(img, 16);
      playerWalkImg = img;
      playerWalkLoaded = true;
    },
    () => { playerWalkLoaded = false; }
  );

  loadFromCandidates(
    obstacleDropCandidates,
    0,
    (img) => {
      removeNearBlackBackground(img, 12);
      removeCornerSolidBackground(img, 16);
      obstacleDropImg = img;
      obstacleDropLoaded = true;
    },
    () => { obstacleDropLoaded = false; }
  );

  loadFromCandidates(stage2BgCandidates, 0, (img) => { stage2BgImg = img; stage2BgLoaded = true; }, () => { stage2BgLoaded = false; });
  loadFromCandidates(stage3BgCandidates, 0, (img) => { stage3BgImg = img; stage3BgLoaded = true; }, () => { stage3BgLoaded = false; });

  loadFromCandidates(
    player2Candidates,
    0,
    (img) => {
      removeNearBlackBackground(img, 12);
      removeCornerSolidBackground(img, 16);
      player2Img = img;
      player2Loaded = true;
    },
    () => { player2Loaded = false; }
  );

  loadFromCandidates(
    gameMasterCandidates,
    0,
    (img) => {
      removeNearBlackBackground(img, 12);
      removeCornerSolidBackground(img, 16);
      gameMasterImg = img;
      gameMasterLoaded = true;
    },
    () => { gameMasterLoaded = false; }
  );

  loadFromCandidates(stage4DayBgCandidates, 0, (img) => { stage4DayBgImg = img; stage4DayBgLoaded = true; }, () => { stage4DayBgLoaded = false; });
  loadFromCandidates(stage4NightBgCandidates, 0, (img) => { stage4NightBgImg = img; stage4NightBgLoaded = true; }, () => { stage4NightBgLoaded = false; });

  loadFromCandidates(
    player3Candidates,
    0,
    (img) => {
      removeNearBlackBackground(img, 12);
      removeCornerSolidBackground(img, 16);
      player3Img = img;
      player3Loaded = true;
    },
    () => { player3Loaded = false; }
  );

  loadFromCandidates(
    npc3DayCandidates,
    0,
    (img) => {
      removeNearBlackBackground(img, 12);
      removeCornerSolidBackground(img, 16);
      npc3DayImg = img;
      npc3DayLoaded = true;
    },
    () => { npc3DayLoaded = false; }
  );

  loadFromCandidates(
    npc4NightCandidates,
    0,
    (img) => {
      removeNearBlackBackground(img, 12);
      removeCornerSolidBackground(img, 16);
      npc4NightImg = img;
      npc4NightLoaded = true;
    },
    () => { npc4NightLoaded = false; }
  );

  loadFromCandidates(
    starCardCandidates,
    0,
    (img) => {
      starCardImg = img;
      starCardLoaded = true;
    },
    () => { starCardLoaded = false; }
  );

  loadFromCandidates(
    rookieCardCandidates,
    0,
    (img) => { rookieCardImg = img; rookieCardLoaded = true; },
    () => { rookieCardLoaded = false; }
  );

  loadFromCandidates(
    apprenticeCardCandidates,
    0,
    (img) => { apprenticeCardImg = img; apprenticeCardLoaded = true; },
    () => { apprenticeCardLoaded = false; }
  );

  loadFromCandidates(
    masterCardCandidates,
    0,
    (img) => { masterCardImg = img; masterCardLoaded = true; },
    () => { masterCardLoaded = false; }
  );

  loadFromCandidates(
    straightGuyCardCandidates,
    0,
    (img) => { straightGuyCardImg = img; straightGuyCardLoaded = true; },
    () => { straightGuyCardLoaded = false; }
  );

  loadFromCandidates(
    warmGuyCardCandidates,
    0,
    (img) => { warmGuyCardImg = img; warmGuyCardLoaded = true; },
    () => { warmGuyCardLoaded = false; }
  );

  loadFromCandidates(
    jokeCardCandidates,
    0,
    (img) => { jokeCardImg = img; jokeCardLoaded = true; },
    () => { jokeCardLoaded = false; }
  );

  loadFromCandidates(
    improveCardCandidates,
    0,
    (img) => { improveCardImg = img; improveCardLoaded = true; },
    () => { improveCardLoaded = false; }
  );

  loadFromCandidates(
    goodCardCandidates,
    0,
    (img) => { goodCardImg = img; goodCardLoaded = true; },
    () => { goodCardLoaded = false; }
  );
}

// 自訂類別：可愛溫馨背景裝飾
class CozyDecor {
  constructor() {
    this.x = random(width || 800);
    this.y = random(height || 600);
    this.size = random(8, 22);
    this.kind = floor(random(3));
    this.vy = random(-0.35, -0.1);
    this.phase = random(TWO_PI);
    const palette = [
      color(252, 168, 180, 120),
      color(255, 214, 150, 130),
      color(248, 142, 162, 115),
      color(235, 185, 215, 120)
    ];
    this.col = random(palette);
  }

  update() {
    this.y += this.vy;
    this.x += sin(frameCount * 0.02 + this.phase) * 0.3;
    if (this.y < -30) {
      this.y = height + 30;
      this.x = random(width);
    }
  }

  display() {
    push();
    translate(this.x, this.y);
    noStroke();
    fill(this.col);
    if (this.kind === 0) {
      circle(0, 0, this.size);
    } else if (this.kind === 1) {
      let s = this.size * 0.45;
      beginShape();
      vertex(0, s * 0.9);
      bezierVertex(-s * 1.4, -s * 0.2, -s * 0.8, -s * 1.2, 0, -s * 0.35);
      bezierVertex(s * 0.8, -s * 1.2, s * 1.4, -s * 0.2, 0, s * 0.9);
      endShape(CLOSE);
    } else {
      let r = this.size * 0.35;
      circle(-r, 0, r * 1.4);
      circle(r, 0, r * 1.4);
      circle(0, -r, r * 1.4);
      circle(0, r, r * 1.4);
      fill(255, 248, 220, 180);
      circle(0, 0, r * 1.1);
    }
    pop();
  }
}

// 自訂類別：第五關全螢幕結算背景的愛心與泡泡
class SummaryHeartBubble {
  constructor() {
    this.reset(true);
  }

  reset(initial = false) {
    let w = width || windowWidth || 800;
    let h = height || windowHeight || 600;
    this.x = random(w);
    this.y = initial ? random(h) : h + random(20, 90);
    this.isHeart = random() < 0.52;
    this.size = this.isHeart ? random(14, 30) : random(14, 42);
    this.vy = random(-0.55, -1.45);
    this.vx = random(-0.4, 0.4);
    this.phase = random(TWO_PI);
    this.alpha = random(110, 195);
    this.heartCol = random([
      color(248, 128, 156, this.alpha),
      color(255, 152, 176, this.alpha),
      color(236, 106, 138, this.alpha)
    ]);
  }

  update() {
    this.y += this.vy;
    this.x += this.vx + sin(frameCount * 0.025 + this.phase) * 0.45;
    if (this.y < -60) {
      this.reset(false);
    }
  }

  display() {
    push();
    translate(this.x, this.y);
    if (this.isHeart) {
      let s = this.size * 0.48;
      noStroke();
      fill(this.heartCol);
      beginShape();
      vertex(0, s * 0.95);
      bezierVertex(-s * 1.5, -s * 0.2, -s * 0.85, -s * 1.25, 0, -s * 0.35);
      bezierVertex(s * 0.85, -s * 1.25, s * 1.5, -s * 0.2, 0, s * 0.95);
      endShape(CLOSE);
    } else {
      stroke(255, 255, 255, min(230, this.alpha + 40));
      strokeWeight(1.8);
      fill(255, 236, 243, this.alpha * 0.45);
      circle(0, 0, this.size);

      noStroke();
      fill(255, 255, 255, min(240, this.alpha + 55));
      ellipse(-this.size * 0.22, -this.size * 0.22, this.size * 0.24, this.size * 0.14);
    }
    pop();
  }
}

// 自訂類別：第二關淡粉色背景中的豐富圖案
class LightPinkHeartOrStar {
  constructor() {
    let maxW = max(200, width || windowWidth || 800);
    let maxH = max(200, getStage2GroundTopY() - 20);
    this.x = random(maxW);
    this.y = random(maxH);
    this.size = random(16, 36);
    this.shapeType = floor(random(4));
    this.phase = random(TWO_PI);
    this.floatAmp = random(3, 8);
    this.rotSpeed = random(-0.008, 0.008);
    const lightPinkPalette = [
      color(255, 182, 202, 145),
      color(255, 196, 214, 155),
      color(246, 168, 190, 135),
      color(255, 208, 222, 150)
    ];
    this.col = random(lightPinkPalette);
  }

  display() {
    let dy = sin(frameCount * 0.025 + this.phase) * this.floatAmp;
    push();
    translate(this.x, this.y + dy);
    rotate(frameCount * this.rotSpeed + this.phase);
    noStroke();
    fill(this.col);

    if (this.shapeType === 0) {
      let s = this.size * 0.48;
      beginShape();
      vertex(0, s * 0.95);
      bezierVertex(-s * 1.5, -s * 0.2, -s * 0.85, -s * 1.25, 0, -s * 0.35);
      bezierVertex(s * 0.85, -s * 1.25, s * 1.5, -s * 0.2, 0, s * 0.95);
      endShape(CLOSE);
    } else if (this.shapeType === 1) {
      let outerR = this.size * 0.52;
      let innerR = outerR * 0.46;
      beginShape();
      for (let i = 0; i < 10; i++) {
        let angle = -HALF_PI + (i * PI) / 5;
        let r = i % 2 === 0 ? outerR : innerR;
        vertex(cos(angle) * r, sin(angle) * r);
      }
      endShape(CLOSE);
    } else if (this.shapeType === 2) {
      let r = this.size * 0.24;
      circle(-r, 0, r * 1.5);
      circle(r, 0, r * 1.5);
      circle(0, -r, r * 1.5);
      circle(0, r, r * 1.5);
      fill(255, 246, 248, 180);
      circle(0, 0, r * 1.1);
    } else {
      circle(0, 0, this.size * 0.65);
    }
    pop();
  }
}

// 自訂類別：第二關上方掉落物
class FallingEntity {
  constructor(type) {
    this.type = type;
    this.size = type === 'star' ? 44 : 56;
    this.x = random(this.size, max(this.size + 10, width - this.size));
    this.y = -this.size;
    this.vy = type === 'star' ? random(2.1, 3.1) : random(2.4, 3.6);
    this.phase = random(TWO_PI);
  }

  update() {
    this.y += this.vy;
    this.x += sin(frameCount * 0.04 + this.phase) * 0.8;
    this.x = constrain(this.x, this.size * 0.6, width - this.size * 0.6);
  }

  display() {
    push();
    translate(this.x, this.y);
    if (this.type === 'star') {
      let outerR = this.size * 0.52;
      let innerR = outerR * 0.46;
      drawingContext.shadowBlur = 12;
      drawingContext.shadowColor = 'rgba(245, 178, 52, 0.45)';
      noStroke();
      fill(255, 214, 92);
      beginShape();
      for (let i = 0; i < 10; i++) {
        let angle = -HALF_PI + (i * PI) / 5;
        let r = i % 2 === 0 ? outerR : innerR;
        vertex(cos(angle) * r, sin(angle) * r);
      }
      endShape(CLOSE);
      drawingContext.shadowBlur = 0;
    } else {
      drawObstacleDropSprite(0, 0, this.size, false);
    }
    pop();
  }
}

// 自訂輔助函式：繪製「關卡角色掉落檔」圖片或備援圖示
function drawObstacleDropSprite(x, y, size, isHit) {
  push();
  translate(x, y);
  if (obstacleDropLoaded && obstacleDropImg && obstacleDropImg.width > 0) {
    let ratio = min(size / obstacleDropImg.width, size / obstacleDropImg.height);
    if (isHit) tint(255, 145);
    image(obstacleDropImg, 0, 0, obstacleDropImg.width * ratio, obstacleDropImg.height * ratio);
  } else {
    stroke(138, 66, 82);
    strokeWeight(2.2);
    fill(238, 132, 148);
    circle(0, 0, size * 0.85);
    noStroke();
    fill(92, 34, 48);
    textSize(10.5);
    textStyle(BOLD);
    text('掉落檔', 0, 1);
  }
  pop();
}

// 自訂函式：取得右上角計分面板的中心座標
function getStarHudCenter() {
  let hudW = min(width * 0.62, 360);
  let hudH = 56;
  return {
    x: width - hudW / 2 - 18,
    y: 44,
    w: hudW,
    h: hudH
  };
}

// 自訂函式：觸發畫面左右晃動效果
function triggerScreenShake(durationFrames = 22, magnitude = 10) {
  screenShakeTimer = durationFrames;
  screenShakeMagnitude = magnitude;
}

// 自訂函式：初始化第二關背景的豐富淺粉色圖案陣列
function initPinkBgShapes() {
  pinkBgShapes = [];
  for (let i = 0; i < 42; i++) {
    pinkBgShapes.push(new LightPinkHeartOrStar());
  }
}

// 自訂函式：初始化第五關全螢幕結算愛心與泡泡
function initStage5SummaryDecors() {
  stage5SummaryDecorItems = [];
  for (let i = 0; i < 36; i++) {
    stage5SummaryDecorItems.push(new SummaryHeartBubble());
  }
}

// 自訂函式：建立第二關不重複題目佇列
function buildShuffledStage2Queue() {
  let indices = [];
  for (let i = 0; i < stage2Questions.length; i++) {
    indices.push(i);
  }
  for (let i = indices.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    let temp = indices[i];
    indices[i] = indices[j];
    indices[j] = temp;
  }
  if (indices.length > 1 && indices[0] === lastQuestionIndex) {
    let temp = indices[0];
    indices[0] = indices[1];
    indices[1] = temp;
  }
  stage2QuestionQueue = indices.slice(0, STAGE2_TOTAL_QUESTIONS);
}

// 自訂函式：建立第三關不重複選擇題佇列（共 3 題）
function buildShuffledStage3Queue() {
  let indices = [];
  for (let i = 0; i < stage3ChoiceQuestions.length; i++) {
    indices.push(i);
  }
  for (let i = indices.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    let temp = indices[i];
    indices[i] = indices[j];
    indices[j] = temp;
  }
  stage3QuestionQueue = indices.slice(0, STAGE3_TOTAL_QUESTIONS);
}

// 自訂函式：取得各關下方平台頂部 Y 座標
function getStage2GroundTopY() {
  let h = height || windowHeight || 600;
  return max(150, h - STAGE2_PLATFORM_H);
}

function getStage3GroundTopY() {
  let h = height || windowHeight || 600;
  return max(150, h - STAGE3_PLATFORM_H);
}

function getStage4GroundTopY() {
  let h = height || windowHeight || 600;
  return max(165, h - STAGE4_PLATFORM_H);
}

// 自訂函式：在下方平台繪製左右鍵與上鍵（手機/平板顯示或觸控支援）
function drawPlatformDirectionalControls(groundTopY, platformH, showJump = true) {
  let showControls = isTouchOrMobileOrTablet || isMobileDevice || isTabletDevice;
  if (!showControls) return;

  let btnH = min(40, max(32, platformH * 0.36));
  let btnW = min(116, max(78, width * 0.24));
  let gap = min(16, max(8, width * 0.03));
  let btnY = groundTopY + platformH - btnH / 2 - 8;

  let totalW = showJump ? (btnW * 3 + gap * 2) : (btnW * 2 + gap);
  let startX = width / 2 - totalW / 2 + btnW / 2;

  platformLeftBtn = { x: startX, y: btnY, w: btnW, h: btnH };
  platformJumpBtn = { x: startX + btnW + gap, y: btnY, w: btnW, h: btnH };
  platformRightBtn = {
    x: showJump ? (startX + (btnW + gap) * 2) : (startX + btnW + gap),
    y: btnY,
    w: btnW,
    h: btnH
  };

  const drawSingleControlKey = (btn, label, active) => {
    push();
    translate(btn.x, btn.y);
    stroke(188, 72, 98);
    strokeWeight(2);
    fill(active ? color(255, 152, 174) : color(255, 250, 248));
    rect(0, 0, btn.w, btn.h, 12);

    noStroke();
    fill(active ? color(92, 22, 38) : color(132, 42, 62));
    let fs = getFittedSingleLineSize(label, btn.w - 10, 13.5, 10.5);
    textSize(fs);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text(label, 0, 1);
    pop();
  };

  drawSingleControlKey(platformLeftBtn, '← 左鍵', touchLeftHeld || keyIsDown(LEFT_ARROW) || keyIsDown(65));
  if (showJump) {
    drawSingleControlKey(platformJumpBtn, '↑ 上鍵', touchJumpLatch || keyIsDown(UP_ARROW) || keyIsDown(87) || keyIsDown(32));
  }
  drawSingleControlKey(platformRightBtn, '右鍵 →', touchRightHeld || keyIsDown(RIGHT_ARROW) || keyIsDown(68));
}

function handlePlatformControlPressAt(px, py) {
  let showControls = isTouchOrMobileOrTablet || isMobileDevice || isTabletDevice;
  if (!showControls) return false;

  if (platformLeftBtn.w > 0 && abs(px - platformLeftBtn.x) <= platformLeftBtn.w / 2 && abs(py - platformLeftBtn.y) <= platformLeftBtn.h / 2) {
    touchLeftHeld = true;
    return true;
  }
  if (platformRightBtn.w > 0 && abs(px - platformRightBtn.x) <= platformRightBtn.w / 2 && abs(py - platformRightBtn.y) <= platformRightBtn.h / 2) {
    touchRightHeld = true;
    return true;
  }
  if (platformJumpBtn.w > 0 && abs(px - platformJumpBtn.x) <= platformJumpBtn.w / 2 && abs(py - platformJumpBtn.y) <= platformJumpBtn.h / 2) {
    touchJumpLatch = true;
    touchJumpTriggerCount++;
    return true;
  }
  return false;
}

function releasePlatformTouchControls() {
  touchLeftHeld = false;
  touchRightHeld = false;
  touchJumpLatch = false;
}

function consumePlatformJumpTrigger() {
  if (touchJumpTriggerCount > 0) {
    touchJumpTriggerCount--;
    return true;
  }
  return false;
}

// 自訂函式：初始化／重置第二關遊戲狀態（星星從 0 起算，累積至第四關）
function initStage2Game() {
  let groundTopY = getStage2GroundTopY();
  starScore = 0;
  hasEarnedStar = false;
  answeredCount = 0;
  activeQuestion = null;
  screenShakeTimer = 0;
  screenShakeMagnitude = 0;
  fallingItems = [];
  fallSpawnTimer = 20;
  releasePlatformTouchControls();
  touchJumpTriggerCount = 0;
  buildShuffledStage2Queue();
  initPinkBgShapes();

  player.w = 88;
  player.h = 88;
  player.x = width / 2;
  player.y = groundTopY - player.h / 2;
  player.vx = 0;
  player.vy = 0;
  player.facing = 1;
  player.onGround = true;
  player.invulnTimer = 0;
}

// 自訂函式：初始化第三關作答題狀態
function initStage3Game() {
  let groundTopY = getStage3GroundTopY();
  stage3BgScrollX = 0;
  stage3AnsweredCount = 0;
  activeChoiceQuestion = null;
  chestToastTimer = 0;
  chestToastText = '';
  hasTriggeredNpcQuiz = false;
  anyChestTouched = false;
  flyingStars = [];
  screenShakeTimer = 0;
  screenShakeMagnitude = 0;
  releasePlatformTouchControls();
  touchJumpTriggerCount = 0;
  buildShuffledStage3Queue();

  stage3Player.w = 92;
  stage3Player.h = 92;
  stage3Player.x = max(80, width * 0.14);
  stage3Player.y = groundTopY - stage3Player.h / 2;
  stage3Player.vx = 0;
  stage3Player.vy = 0;
  stage3Player.facing = 1;
  stage3Player.onGround = true;

  stage3Npc.w = 96;
  stage3Npc.h = 96;
  stage3Npc.x = min(width - 80, width * 0.86);
  stage3Npc.y = groundTopY - stage3Npc.h / 2;

  let lootPair = random() < 0.5 ? ['star', 'penalty'] : ['penalty', 'star'];
  let midBaseY = constrain(height * 0.5, 185, groundTopY - 125);
  let centerSpreadX = min(140, width * 0.17);

  stage3Chests = [
    {
      baseX: width / 2 - centerSpreadX,
      baseY: midBaseY,
      x: width / 2 - centerSpreadX,
      y: midBaseY,
      w: 104,
      h: 96,
      opened: false,
      closedByPenalty: false,
      loot: lootPair[0],
      bobPhase: 0,
      bobAmp: 16
    },
    {
      baseX: width / 2 + centerSpreadX,
      baseY: midBaseY,
      x: width / 2 + centerSpreadX,
      y: midBaseY,
      w: 104,
      h: 96,
      opened: false,
      closedByPenalty: false,
      loot: lootPair[1],
      bobPhase: PI,
      bobAmp: 16
    }
  ];
}

// 自訂函式：在第四關下方平台生成不固定間距、可疊加的「關卡角色掉落檔」障礙物，並讓「關主1檔」遠離障礙物
function spawnStage4PlatformFeaturesUpTo(targetWorldX) {
  while (nextStage4FeatureWorldX < targetWorldX) {
    let obsSize = 54;
    let stackRoll = random();

    stage4DropObstacles.push({
      worldX: nextStage4FeatureWorldX,
      offsetY: 0,
      size: obsSize,
      hit: false
    });

    if (stackRoll < 0.42) {
      let upperOffsetY = obsSize * 0.86 + random(2, 8);
      stage4DropObstacles.push({
        worldX: nextStage4FeatureWorldX + random(-6, 6),
        offsetY: upperOffsetY,
        size: obsSize,
        hit: false
      });
    }

    obstaclesSinceLastChest++;

    if (obstaclesSinceLastChest >= chestSpawnIntervalObstacles) {
      let chestWorldX = nextStage4FeatureWorldX + random(330, 430);
      stage4Chests.push({
        worldX: chestWorldX,
        w: 88,
        h: 88,
        triggered: false,
        bobPhase: random(TWO_PI)
      });
      obstaclesSinceLastChest = 0;
      chestSpawnIntervalObstacles = floor(random(5, 7));
      nextStage4FeatureWorldX = chestWorldX + random(360, 520);
    } else {
      let irregularGap = random([235, 310, 395, 485, 560]) + random(-35, 45);
      nextStage4FeatureWorldX += irregularGap;
    }
  }
}

// 自訂函式：初始化第四關作答題狀態
function initStage4Game() {
  let groundTopY = getStage4GroundTopY();
  stage4BgScrollX = 0;
  stage4AnsweredCount = 0;
  stage4McqDone = false;
  stage4TfDone = false;
  activeStage4Question = null;
  screenShakeTimer = 0;
  screenShakeMagnitude = 0;
  stage4JumpKeyLatch = false;
  releasePlatformTouchControls();
  touchJumpTriggerCount = 0;

  stage4Player.w = 92;
  stage4Player.h = 92;
  stage4Player.x = max(115, width * 0.22);
  stage4Player.y = groundTopY - stage4Player.h / 2;
  stage4Player.vx = STAGE4_AUTO_SCROLL_SPEED;
  stage4Player.vy = 0;
  stage4Player.facing = 1;
  stage4Player.onGround = true;
  stage4Player.jumpsUsed = 0;
  stage4Player.maxJumps = 2;
  stage4Player.invulnTimer = 0;

  stage4DropObstacles = [];
  stage4Chests = [];
  obstaclesSinceLastChest = 0;
  chestSpawnIntervalObstacles = 5;
  nextStage4FeatureWorldX = stage4Player.x + max(420, width * 0.48);
  spawnStage4PlatformFeaturesUpTo(stage4BgScrollX + width * 2.8);
}

// 自訂函式：初始化第五關
function initStage5Game() {
  isPlayingStage2 = false;
  isPlayingStage3 = false;
  isPlayingStage4 = false;
  isPlayingStage5 = true;
  selectedStageIndex = null;

  stage5Gender = null;
  stage5Title = '';
  stage5Queue = [];
  stage5CurrentIndex = 0;
  stage5ActiveQuestion = null;
  stage5SelectedOptionIdx = -1;
  stage5FeedbackTimer = 0;
  stage5FeedbackText = '';
  stage5FeedbackIsCorrect = false;
  stage5CompletedSummary = false;
  stage5Score = 0;
  stage5CorrectCount = 0;
  stage5SummaryPhase = 'stars';
  stage5SummaryTimer = 0;
  stage5SummaryStars = [];
  stage5BigStarScale = 0;
  stage5BigStarExplodeParticles = [];
  stage5FirstCardPopScale = 0;
  stage5FirstCardMoveProgress = 0;
  stage5SecondCardPopScale = 0;
  stage5SecondCardPopSoundPlayed = false;
  stage5DownloadToastTimer = 0;
  stage5DownloadToastText = '';
  enlargedSummaryCardKey = null;
  stage5FirstCardHitBox = { x: 0, y: 0, w: 0, h: 0 };
  stage5SecondCardHitBox = { x: 0, y: 0, w: 0, h: 0 };
  screenShakeTimer = 0;
  screenShakeMagnitude = 0;
}

// 自訂函式：根據選擇的性別建立題目順序打亂後的 10 題佇列，每題選項依 A、B、C 順序排列
function startStage5QuizForGender(gender) {
  stage5Gender = gender;
  let sourceBank = gender === 'male' ? stage5MaleQuestions : stage5FemaleQuestions;
  stage5Title = gender === 'male'
    ? '生理期男友求生指南｜情境測驗'
    : '生理期照護知識測驗';

  let indices = [];
  for (let i = 0; i < sourceBank.length; i++) {
    indices.push(i);
  }
  for (let i = indices.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    let tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }

  stage5Queue = indices.slice(0, STAGE5_TOTAL_QUESTIONS).map((bankIdx) => {
    let rawItem = sourceBank[bankIdx];
    return {
      q: rawItem.q,
      options: rawItem.options.slice(),
      answerIndex: rawItem.answerIndex
    };
  });

  stage5Score = 0;
  stage5CorrectCount = 0;
  stage5CurrentIndex = 0;
  stage5SelectedOptionIdx = -1;
  stage5FeedbackTimer = 0;
  stage5FeedbackText = '';
  stage5CompletedSummary = false;
  enlargedSummaryCardKey = null;
  stage5ActiveQuestion = stage5Queue.length > 0 ? stage5Queue[0] : null;
}

// 自訂函式：取得第五關結算上方「答對題數」與「星星列」的位置
function getStage5SummaryLayout() {
  let centerX = width / 2;
  let topTitleY = max(56, height * 0.1);
  let correctCountY = topTitleY + 46;
  let starRowY = correctCountY + 42;
  let centerStageY = max(starRowY + 125, height * 0.56);
  return {
    centerX,
    topTitleY,
    correctCountY,
    starRowY,
    centerStageY
  };
}

// 自訂函式：啟動第五關全螢幕結算演出
function startStage5CompletionSummary() {
  completedStages[4] = true;
  stage5CompletedSummary = true;
  stage5ActiveQuestion = null;
  enlargedSummaryCardKey = null;
  stage5SummaryPhase = 'stars';
  stage5SummaryTimer = 0;
  stage5BigStarScale = 0;
  stage5BigStarExplodeParticles = [];
  stage5FirstCardPopScale = 0;
  stage5FirstCardMoveProgress = 0;
  stage5SecondCardPopScale = 0;
  stage5SecondCardPopSoundPlayed = false;
  initStage5SummaryDecors();

  let layout = getStage5SummaryLayout();
  let starCount = max(0, starScore);
  let availW = min(width * 0.78, 460);
  let spacing = starCount > 1 ? min(44, availW / (starCount - 1)) : 0;
  let startX = layout.centerX - (spacing * (starCount - 1)) / 2;

  stage5SummaryStars = [];
  for (let i = 0; i < starCount; i++) {
    let tx = startX + i * spacing;
    let ty = layout.starRowY;
    stage5SummaryStars.push({
      index: i,
      progress: 0,
      scale: 0,
      x: tx,
      y: ty,
      targetX: tx,
      targetY: ty
    });
  }
}

// 自訂函式：依前四關獲得的星星數取得星星卡片資訊
function getStarRewardCardSpec(starsEarned) {
  if (starsEarned >= 9) {
    return {
      fileName: '生理小高手.png',
      label: '生理小高手',
      rangeText: '前四關累計 9 ～ 10 顆星',
      img: masterCardLoaded && masterCardImg ? masterCardImg : null,
      accentColor: color(214, 92, 122),
      bgTint: color(255, 244, 246)
    };
  }
  if (starsEarned >= 5) {
    return {
      fileName: '生理見習生.png',
      label: '生理見習生',
      rangeText: '前四關累計 5 ～ 8 顆星',
      img: apprenticeCardLoaded && apprenticeCardImg ? apprenticeCardImg : null,
      accentColor: color(198, 108, 128),
      bgTint: color(255, 247, 244)
    };
  }
  return {
    fileName: '生理菜鳥.png',
    label: '生理菜鳥',
    rangeText: '前四關累計 1 ～ 4 顆星（目前 ' + starsEarned + ' 顆）',
    img: rookieCardLoaded && rookieCardImg ? rookieCardImg : null,
    accentColor: color(182, 118, 132),
    bgTint: color(255, 249, 247)
  };
}

// 自訂函式：依性別與答對題數／分數取得第五關作答卡片資訊
function getStage5ScoreCardSpec(genderVal, scoreVal, correctCountVal) {
  if (genderVal === 'female') {
    if (correctCountVal >= 8) {
      return {
        fileName: 'Good.png',
        label: 'Good',
        rangeText: '女生測驗答對 8 ～ 10 題（本局答對 ' + correctCountVal + ' 題）',
        img: goodCardLoaded && goodCardImg ? goodCardImg : null,
        accentColor: color(76, 168, 118),
        bgTint: color(242, 255, 247)
      };
    }
    if (correctCountVal >= 5) {
      return {
        fileName: '觀念有待加強.png',
        label: '觀念有待加強',
        rangeText: '女生測驗答對 5 ～ 7 題（本局答對 ' + correctCountVal + ' 題）',
        img: improveCardLoaded && improveCardImg ? improveCardImg : null,
        accentColor: color(218, 146, 62),
        bgTint: color(255, 250, 240)
      };
    }
    return {
      fileName: '你在開玩笑嗎.png',
      label: '你在開玩笑嗎',
      rangeText: '女生測驗答對 1 ～ 4 題（本局答對 ' + correctCountVal + ' 題）',
      img: jokeCardLoaded && jokeCardImg ? jokeCardImg : null,
      accentColor: color(212, 82, 108),
      bgTint: color(255, 243, 246)
    };
  }

  if (scoreVal >= 70) {
    return {
      fileName: '貼心暖男.png',
      label: '貼心暖男',
      rangeText: '男生測驗 70 ～ 100 分（本關 ' + scoreVal + ' 分）',
      img: warmGuyCardLoaded && warmGuyCardImg ? warmGuyCardImg : null,
      accentColor: color(216, 98, 124),
      bgTint: color(255, 244, 247)
    };
  }
  return {
    fileName: '鋼鐵直男.png',
    label: '鋼鐵直男',
    rangeText: '男生測驗 0 ～ 60 分（本關 ' + scoreVal + ' 分）',
    img: straightGuyCardLoaded && straightGuyCardImg ? straightGuyCardImg : null,
    accentColor: color(86, 126, 184),
    bgTint: color(242, 248, 255)
  };
}

// 自訂函式：觸發大星星爆炸粒子特效
function spawnStage5BigStarExplosion(cx, cy) {
  stage5BigStarExplodeParticles = [];
  const colors = [
    color(255, 214, 66),
    color(255, 134, 162),
    color(255, 242, 162),
    color(246, 102, 136),
    color(255, 188, 76)
  ];
  for (let i = 0; i < 52; i++) {
    let angle = (TWO_PI * i) / 52 + random(-0.1, 0.1);
    let speed = random(3.0, 10.2);
    stage5BigStarExplodeParticles.push({
      x: cx,
      y: cy,
      vx: cos(angle) * speed,
      vy: sin(angle) * speed - random(1.0, 3.2),
      size: random(8, 18),
      rot: random(TWO_PI),
      vRot: random(-0.22, 0.22),
      life: 1.0,
      decay: random(0.018, 0.032),
      col: random(colors),
      isStar: i % 2 === 0
    });
  }
}

// 自訂函式：更新第五關結算畫面各階段動畫
function updateStage5SummaryAnimation() {
  if (!stage5CompletedSummary) return;

  if (stage5DownloadToastTimer > 0) {
    stage5DownloadToastTimer--;
  }

  for (let dec of stage5SummaryDecorItems) {
    dec.update();
  }

  let layout = getStage5SummaryLayout();
  let starCount = stage5SummaryStars.length;
  let availW = min(width * 0.78, 460);
  let spacing = starCount > 1 ? min(44, availW / (starCount - 1)) : 0;
  let startX = layout.centerX - (spacing * (starCount - 1)) / 2;

  for (let i = 0; i < stage5SummaryStars.length; i++) {
    let st = stage5SummaryStars[i];
    st.targetX = startX + i * spacing;
    st.targetY = layout.starRowY;
  }

  stage5SummaryTimer++;

  if (stage5SummaryPhase === 'stars') {
    let allStarsDone = true;
    for (let i = 0; i < stage5SummaryStars.length; i++) {
      let st = stage5SummaryStars[i];
      let startFrame = i * 10;
      if (stage5SummaryTimer >= startFrame) {
        st.progress = min(1, st.progress + 0.065);
        let p = st.progress;

        if (p < 0.55) {
          let tUp = p / 0.55;
          st.scale = lerp(0, 1.65, 1 - pow(1 - tUp, 2));
        } else {
          let tDown = (p - 0.55) / 0.45;
          st.scale = lerp(1.65, 1.0, 1 - pow(1 - tDown, 2));
        }

        let moveT = constrain((p - 0.25) / 0.75, 0, 1);
        let easeMove = 1 - pow(1 - moveT, 3);
        let popStartX = layout.centerX;
        let popStartY = layout.centerStageY;
        st.x = lerp(popStartX, st.targetX, easeMove);
        st.y = lerp(popStartY, st.targetY, easeMove) - sin(easeMove * PI) * 24;

        if (p < 1) {
          allStarsDone = false;
        } else {
          st.x = st.targetX;
          st.y = st.targetY;
          st.scale = 1.0;
        }
      } else {
        allStarsDone = false;
      }
    }

    if (allStarsDone && stage5SummaryTimer > starCount * 10 + 12) {
      stage5SummaryPhase = 'big_star_pop';
      stage5SummaryTimer = 0;
      stage5BigStarScale = 0.1;
    }
  } else if (stage5SummaryPhase === 'big_star_pop') {
    let t = min(1, stage5SummaryTimer / 24);
    stage5BigStarScale = lerp(0.15, 1.35, 1 - pow(1 - t, 2));
    if (stage5SummaryTimer >= 28) {
      stage5SummaryPhase = 'big_star_explode';
      stage5SummaryTimer = 0;
      triggerScreenShake(20, 10);
      playBigStarPopSound();
      spawnStage5BigStarExplosion(layout.centerX, layout.centerStageY);
    }
  } else if (stage5SummaryPhase === 'big_star_explode') {
    stage5BigStarScale = lerp(1.35, 2.2, 0.25);
    for (let i = stage5BigStarExplodeParticles.length - 1; i >= 0; i--) {
      let pt = stage5BigStarExplodeParticles[i];
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.vy += 0.2;
      pt.rot += pt.vRot;
      pt.life -= pt.decay;
      if (pt.life <= 0) {
        stage5BigStarExplodeParticles.splice(i, 1);
      }
    }

    if (stage5SummaryTimer >= 18) {
      stage5SummaryPhase = 'first_card';
      stage5SummaryTimer = 0;
      stage5FirstCardPopScale = 0.2;
      stage5FirstCardMoveProgress = 0;
    }
  } else if (stage5SummaryPhase === 'first_card') {
    stage5FirstCardPopScale = lerp(stage5FirstCardPopScale, 1.0, 0.22);
    if (abs(1.0 - stage5FirstCardPopScale) < 0.015) {
      stage5FirstCardPopScale = 1.0;
    }

    for (let i = stage5BigStarExplodeParticles.length - 1; i >= 0; i--) {
      let pt = stage5BigStarExplodeParticles[i];
      pt.x += pt.vx * 0.85;
      pt.y += pt.vy * 0.85;
      pt.vy += 0.16;
      pt.rot += pt.vRot;
      pt.life -= pt.decay * 1.1;
      if (pt.life <= 0) {
        stage5BigStarExplodeParticles.splice(i, 1);
      }
    }

    const threeSecondsFrames = 180;
    if (stage5SummaryTimer > threeSecondsFrames) {
      stage5FirstCardMoveProgress = min(1, stage5FirstCardMoveProgress + 0.045);
      if (stage5FirstCardMoveProgress >= 1) {
        stage5SummaryPhase = 'second_card';
        stage5SummaryTimer = 0;
        stage5SecondCardPopScale = 0.2;
        if (!stage5SecondCardPopSoundPlayed) {
          stage5SecondCardPopSoundPlayed = true;
          playBigStarPopSound();
        }
      }
    }
  } else if (stage5SummaryPhase === 'second_card') {
    if (!stage5SecondCardPopSoundPlayed) {
      stage5SecondCardPopSoundPlayed = true;
      playBigStarPopSound();
    }
    stage5SecondCardPopScale = lerp(stage5SecondCardPopScale, 1.0, 0.22);
    if (abs(1.0 - stage5SecondCardPopScale) < 0.015) {
      stage5SecondCardPopScale = 1.0;
    }
  }
}

// 自訂函式：繪製單顆結算星星
function drawSummaryStarItem(sx, sy, sScale) {
  if (sScale <= 0.01) return;
  push();
  translate(sx, sy);
  scale(sScale);
  let outerR = 15;
  let innerR = 6.8;
  drawingContext.shadowBlur = 12;
  drawingContext.shadowColor = 'rgba(255, 204, 48, 0.7)';
  noStroke();
  fill(255, 216, 78);
  beginShape();
  for (let i = 0; i < 10; i++) {
    let angle = -HALF_PI + (i * PI) / 5;
    let r = i % 2 === 0 ? outerR : innerR;
    vertex(cos(angle) * r, sin(angle) * r);
  }
  endShape(CLOSE);
  drawingContext.shadowBlur = 0;
  pop();
}

// 自訂函式：繪製中央大星星
function drawStage5BigStar(cx, cy, sScale, alphaVal = 255) {
  if (sScale <= 0.02 || alphaVal <= 0) return;
  push();
  translate(cx, cy);
  scale(sScale);
  rotate(sin(frameCount * 0.08) * 0.08);
  let outerR = 76;
  let innerR = 34;
  drawingContext.shadowBlur = 24;
  drawingContext.shadowColor = 'rgba(255, 196, 36, 0.75)';
  noStroke();
  fill(255, 214, 68, alphaVal);
  beginShape();
  for (let i = 0; i < 10; i++) {
    let angle = -HALF_PI + (i * PI) / 5;
    let r = i % 2 === 0 ? outerR : innerR;
    vertex(cos(angle) * r, sin(angle) * r);
  }
  endShape(CLOSE);
  drawingContext.shadowBlur = 0;
  pop();
}

// 自訂函式：繪製大星星爆炸粒子
function drawStage5BigStarExplosionParticles() {
  for (let pt of stage5BigStarExplodeParticles) {
    push();
    translate(pt.x, pt.y);
    rotate(pt.rot);
    noStroke();
    let c = color(red(pt.col), green(pt.col), blue(pt.col), pt.life * 255);
    fill(c);
    if (pt.isStar) {
      let r = pt.size * 0.65;
      beginShape();
      for (let i = 0; i < 10; i++) {
        let ang = -HALF_PI + (i * PI) / 5;
        let rad = i % 2 === 0 ? r : r * 0.45;
        vertex(cos(ang) * rad, sin(ang) * rad);
      }
      endShape(CLOSE);
    } else {
      rect(0, 0, pt.size, pt.size * 0.75, 3);
    }
    pop();
  }
}

// 自訂函式：繪製單張獎勵卡片（支援 PNG 圖檔與備援卡片）
function drawSingleRewardPngCard(cx, cy, boxW, boxH, spec, topBadgeText, bottomHintText) {
  push();
  translate(cx, cy);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);

  drawingContext.shadowBlur = 18;
  drawingContext.shadowColor = 'rgba(198, 98, 120, 0.28)';

  if (spec.img && spec.img.width > 0 && spec.img.height > 0) {
    let badgeH = 22;
    let availH = max(70, boxH - badgeH - 8);
    let availW = max(90, boxW - 10);
    let ratio = min(availW / spec.img.width, availH / spec.img.height);
    let drawW = spec.img.width * ratio;
    let drawH = spec.img.height * ratio;

    let badgeSize = getFittedSingleLineSize(topBadgeText, boxW - 8, 12.5, 9.5);
    noStroke();
    fill(168, 68, 90);
    textSize(badgeSize);
    textStyle(BOLD);
    text(topBadgeText, 0, -drawH / 2 - 11);

    noTint();
    image(spec.img, 0, 6, drawW, drawH);
  } else {
    stroke(spec.accentColor);
    strokeWeight(2.5);
    fill(spec.bgTint);
    rect(0, 0, boxW, boxH, 20);

    let badgeText = topBadgeText + '（' + spec.fileName + '）';
    let badgeSize = getFittedSingleLineSize(badgeText, boxW - 18, 12, 9.5);
    noStroke();
    fill(168, 68, 90);
    textSize(badgeSize);
    textStyle(BOLD);
    text(badgeText, 0, -boxH * 0.28);

    let labelText = '【' + spec.label + '】';
    let labelSize = getFittedSingleLineSize(labelText, boxW - 18, 22, 14);
    fill(194, 52, 84);
    textSize(labelSize);
    textStyle(BOLD);
    text(labelText, 0, -boxH * 0.02);

    let fittedHint = fitTextInBox(bottomHintText, boxW - 20, boxH * 0.28, 13, 10);
    fill(112, 66, 76);
    textSize(fittedHint.fontSize);
    textLeading(fittedHint.fontSize * 1.35);
    textStyle(NORMAL);
    text(fittedHint.text, 0, boxH * 0.24);
  }

  drawingContext.shadowBlur = 0;
  pop();
}

// 自訂函式：繪製結算畫面中被點擊放大的卡片檢視遮罩
function drawEnlargedSummaryCardOverlay(starCardSpec, quizCardSpec) {
  if (!enlargedSummaryCardKey) return;

  const isFirst = enlargedSummaryCardKey === 'first';
  const spec = isFirst ? starCardSpec : quizCardSpec;
  const badgeText = isFirst
    ? ('星星卡片・' + spec.label + '（點一下縮小）')
    : ('第五關卡片・' + spec.label + '（點一下縮小）');

  const maxBoxW = min(width * 0.88, 540);
  const maxBoxH = min(height * 0.78, 560);

  push();
  textAlign(CENTER, CENTER);
  rectMode(CENTER);

  noStroke();
  fill(78, 34, 46, 178);
  rect(width / 2, height / 2, width, height);

  drawSingleRewardPngCard(
    width / 2,
    height / 2 - 10,
    maxBoxW,
    maxBoxH,
    spec,
    badgeText,
    spec.rangeText
  );

  noStroke();
  fill(255, 248, 250);
  textSize(13.5);
  textStyle(BOLD);
  text('點擊卡片或空白處即可關閉放大', width / 2, height / 2 + maxBoxH / 2 + 18);
  pop();
}

// 自訂函式：繪製卡片下方的「儲存下載」按鈕
function drawCardDownloadButton(btnObj, bx, by, bw, bh, labelText = '儲存下載') {
  btnObj.x = bx;
  btnObj.y = by;
  btnObj.w = bw;
  btnObj.h = bh;

  let isHover = isMouseInsideButton(btnObj);
  let fs = getFittedSingleLineSize(labelText, bw - 12, 12.5, 10);

  push();
  translate(bx, by);
  stroke(196, 84, 108);
  strokeWeight(2);
  fill(isHover ? color(255, 168, 182) : color(255, 248, 244));
  rect(0, 0, bw, bh, bh / 2);

  noStroke();
  fill(138, 38, 62);
  textSize(fs);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text(labelText, 0, 1);
  pop();
}

// 自訂函式：當第 2～4 關星星被扣完時返回到第二頁面並顯示「星星被扣光」提示視窗
function returnToSecondPage() {
  isPlayingStage2 = false;
  isPlayingStage3 = false;
  isPlayingStage4 = false;
  isPlayingStage5 = false;
  activeQuestion = null;
  activeChoiceQuestion = null;
  activeStage4Question = null;
  stage5ActiveQuestion = null;
  enlargedSummaryCardKey = null;
  fallingItems = [];
  flyingStars = [];
  screenShakeTimer = 0;
  releasePlatformTouchControls();
  isGameStarted = true;
  selectedStageIndex = null;
  showStarDepletedModal = true;
}

// 裝置方向提示遮罩（平板需橫向全螢幕、手機需直向）
function drawDeviceOrientationGuideOverlay() {
  if (isTabletDevice && isPortraitOrientation()) {
    push();
    noStroke();
    fill(255, 242, 246, 242);
    rect(width / 2, height / 2, width, height);

    let boxW = min(width * 0.86, 460);
    let boxH = 230;
    stroke(214, 118, 136);
    strokeWeight(2.5);
    fill(255, 251, 248);
    rect(width / 2, height / 2, boxW, boxH, 24);

    noStroke();
    fill(186, 56, 84);
    textSize(20);
    textStyle(BOLD);
    text('請將平板橫放遊玩', width / 2, height / 2 - 36);

    let fitted = fitTextInBox(
      '使用平板時請橫向放置，並以全螢幕模式進行遊戲，畫面會更完整舒適喔！',
      boxW - 44,
      90,
      14.5,
      12
    );
    fill(118, 68, 78);
    textSize(fitted.fontSize);
    textLeading(fitted.fontSize * 1.45);
    textStyle(NORMAL);
    text(fitted.text, width / 2, height / 2 + 24);
    pop();
    return true;
  }

  if (isMobileDevice && isLandscapeOrientation()) {
    push();
    noStroke();
    fill(255, 242, 246, 242);
    rect(width / 2, height / 2, width, height);

    let boxW = min(width * 0.86, 440);
    let boxH = 220;
    stroke(214, 118, 136);
    strokeWeight(2.5);
    fill(255, 251, 248);
    rect(width / 2, height / 2, boxW, boxH, 24);

    noStroke();
    fill(186, 56, 84);
    textSize(19);
    textStyle(BOLD);
    text('請將手機轉為直向', width / 2, height / 2 - 34);

    let fitted = fitTextInBox(
      '使用手機時請直向遊玩，畫面會自動符合手機螢幕大小。',
      boxW - 44,
      86,
      14.5,
      12
    );
    fill(118, 68, 78);
    textSize(fitted.fontSize);
    textLeading(fitted.fontSize * 1.45);
    textStyle(NORMAL);
    text(fitted.text, width / 2, height / 2 + 22);
    pop();
    return true;
  }

  return false;
}

// p5.js 初始化函式
function setup() {
  detectDeviceType();
  const { vw, vh } = getViewportSize();
  createCanvas(vw, vh);
  imageMode(CENTER);
  rectMode(CENTER);
  textAlign(CENTER, CENTER);
  textFont('sans-serif');

  cozyDecors = [];
  for (let i = 0; i < 28; i++) {
    cozyDecors.push(new CozyDecor());
  }
  initPinkBgShapes();
  initStage5SummaryDecors();
}

// p5.js 主繪圖迴圈
function draw() {
  textAlign(CENTER, CENTER);
  rectMode(CENTER);
  imageMode(CENTER);
  background(255, 240, 244);

  if (isGameStarted && isPlayingStage2) {
    push();
    if (screenShakeTimer > 0) {
      let shakeX = sin(frameCount * 1.4) * screenShakeMagnitude * (screenShakeTimer / 22);
      translate(shakeX, 0);
      screenShakeTimer--;
    }
    drawStage2Screen();
    pop();
    drawDeviceOrientationGuideOverlay();
    updateStage2CursorStyle();
    return;
  }

  if (isGameStarted && isPlayingStage3) {
    push();
    if (screenShakeTimer > 0) {
      let shakeX = sin(frameCount * 1.4) * screenShakeMagnitude * (screenShakeTimer / 22);
      translate(shakeX, 0);
      screenShakeTimer--;
    }
    drawStage3Screen();
    pop();
    drawDeviceOrientationGuideOverlay();
    updateStage3CursorStyle();
    return;
  }

  if (isGameStarted && isPlayingStage4) {
    push();
    if (screenShakeTimer > 0) {
      let shakeX = sin(frameCount * 1.4) * screenShakeMagnitude * (screenShakeTimer / 22);
      translate(shakeX, 0);
      screenShakeTimer--;
    }
    drawStage4Screen();
    pop();
    drawDeviceOrientationGuideOverlay();
    updateStage4CursorStyle();
    return;
  }

  if (isGameStarted && isPlayingStage5) {
    push();
    if (screenShakeTimer > 0) {
      let shakeX = sin(frameCount * 1.4) * screenShakeMagnitude * (screenShakeTimer / 22);
      translate(shakeX, 0);
      screenShakeTimer--;
    }
    drawStage5Screen();
    pop();
    drawDeviceOrientationGuideOverlay();
    updateStage5CursorStyle();
    return;
  }

  if (isGameStarted) {
    drawFullScreenStageMap();
    updateStageCursorStyle();
    if (selectedStageIndex !== null) {
      drawStageDetailModal(selectedStageIndex);
    }
    if (showStarDepletedModal) {
      drawStarDepletedModal();
    }
    drawDeviceOrientationGuideOverlay();
    return;
  }

  let floatOffsetY = sin(frameCount * 0.035) * 9;
  drawFullScreenBackground();
  let titleBottomY = drawTitleBanner(floatOffsetY);
  drawMenuButtons(titleBottomY, floatOffsetY);
  updateCursorStyle();

  if (showGuideModal) {
    drawGuideModal();
  }
  drawDeviceOrientationGuideOverlay();
}

// --- 第五關獨立分數計分面板、作答畫面與全螢幕結算畫面 ---

function drawStage5ScoreHud() {
  let hud = getStarHudCenter();
  let answeredSoFar = stage5CompletedSummary
    ? STAGE5_TOTAL_QUESTIONS
    : min(stage5CurrentIndex, STAGE5_TOTAL_QUESTIONS);
  let hudText = '分數：' + stage5Score + ' 分  (' + answeredSoFar + '/' + STAGE5_TOTAL_QUESTIONS + ' 題)';
  let hudFontSize = getFittedSingleLineSize(hudText, hud.w - 24, 19, 12);

  push();
  drawingContext.shadowBlur = 12;
  drawingContext.shadowColor = 'rgba(208, 108, 128, 0.28)';
  stroke(212, 112, 128);
  strokeWeight(2.6);
  fill(255, 251, 247, 250);
  rect(hud.x, hud.y, hud.w, hud.h, 28);
  drawingContext.shadowBlur = 0;

  noStroke();
  fill(172, 54, 80);
  textSize(hudFontSize);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text(hudText, hud.x, hud.y + 1);
  pop();
}

function drawStage5Screen() {
  if (stage5CompletedSummary) {
    updateStage5SummaryAnimation();
    drawStage5FullScreenSummary();
    return;
  }

  drawCozyFullScreenBackdrop();

  if (stage5Gender !== null) {
    drawStage5ScoreHud();
  }

  stage5BackToMapBtn.w = 122;
  stage5BackToMapBtn.h = 38;
  stage5BackToMapBtn.x = 18 + stage5BackToMapBtn.w / 2;
  stage5BackToMapBtn.y = 44;
  let hoverBack = isPointInsideButton(mouseX, mouseY, stage5BackToMapBtn);
  let backLabel = '← 關卡地圖';
  let backFontSize = getFittedSingleLineSize(backLabel, stage5BackToMapBtn.w - 16, 13, 10);

  push();
  translate(stage5BackToMapBtn.x, stage5BackToMapBtn.y);
  stroke(212, 112, 128);
  strokeWeight(2);
  fill(hoverBack ? color(255, 168, 178) : color(255, 250, 246));
  rect(0, 0, stage5BackToMapBtn.w, stage5BackToMapBtn.h, 19);
  noStroke();
  fill(124, 48, 62);
  textSize(backFontSize);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text(backLabel, 0, 1);
  pop();

  if (stage5Gender === null) {
    drawStage5GenderSelectCard();
    return;
  }

  drawStage5QuizCard();
}

function drawStage5GenderSelectCard() {
  let cardW = min(width * 0.92, 580);
  let cardH = min(height * 0.72, 390);
  let cardX = width / 2;
  let cardY = height / 2 + 20;

  push();
  textAlign(CENTER, CENTER);
  drawingContext.shadowBlur = 16;
  drawingContext.shadowColor = 'rgba(218, 124, 140, 0.25)';
  stroke(214, 126, 138);
  strokeWeight(3);
  fill(255, 251, 247, 250);
  rect(cardX, cardY, cardW, cardH, 28);
  drawingContext.shadowBlur = 0;

  let titleStr = '第五關：男女測驗題';
  let titleSize = getFittedSingleLineSize(titleStr, cardW - 48, 22, 15);
  noStroke();
  fill(196, 82, 104);
  textSize(titleSize);
  textStyle(BOLD);
  text(titleStr, cardX, cardY - cardH / 2 + 38);

  let introStr = '本關共 10 題（每題 10 分）；男生依分數獲得卡片，女生依答對題數（1～4／5～7／8～10 題）獲得卡片！';
  let fittedIntro = fitTextInBox(introStr, cardW - 56, 84, 14.5, 11.5);
  fill(122, 74, 84);
  textSize(fittedIntro.fontSize);
  textLeading(fittedIntro.fontSize * 1.42);
  textStyle(NORMAL);
  text(fittedIntro.text, cardX, cardY - cardH / 2 + 98);

  let btnW = min(cardW * 0.42, 185);
  let btnH = 54;
  let btnGap = min(24, cardW * 0.04);
  let btnY = cardY + 26;

  stage5MaleBtn.w = btnW;
  stage5MaleBtn.h = btnH;
  stage5MaleBtn.x = cardX - (btnW / 2 + btnGap / 2);
  stage5MaleBtn.y = btnY;

  stage5FemaleBtn.w = btnW;
  stage5FemaleBtn.h = btnH;
  stage5FemaleBtn.x = cardX + (btnW / 2 + btnGap / 2);
  stage5FemaleBtn.y = btnY;

  let hoverMale = isPointInsideButton(mouseX, mouseY, stage5MaleBtn);
  let hoverFemale = isPointInsideButton(mouseX, mouseY, stage5FemaleBtn);
  let maleFontSize = getFittedSingleLineSize('男生測驗', btnW - 18, 17.5, 12.5);
  let femaleFontSize = getFittedSingleLineSize('女生測驗', btnW - 18, 17.5, 12.5);

  push();
  translate(stage5MaleBtn.x, stage5MaleBtn.y);
  stroke(118, 152, 208);
  strokeWeight(2.5);
  fill(hoverMale ? color(198, 222, 255) : color(222, 236, 255));
  rect(0, 0, stage5MaleBtn.w, stage5MaleBtn.h, 27);
  noStroke();
  fill(46, 78, 128);
  textSize(maleFontSize);
  textStyle(BOLD);
  text('男生測驗', 0, 1);
  pop();

  push();
  translate(stage5FemaleBtn.x, stage5FemaleBtn.y);
  stroke(214, 112, 134);
  strokeWeight(2.5);
  fill(hoverFemale ? color(255, 186, 202) : color(255, 212, 222));
  rect(0, 0, stage5FemaleBtn.w, stage5FemaleBtn.h, 27);
  noStroke();
  fill(142, 46, 70);
  textSize(femaleFontSize);
  textStyle(BOLD);
  text('女生測驗', 0, 1);
  pop();

  let noteStr = '男生：鋼鐵直男／貼心暖男 ｜ 女生：你在開玩笑嗎／觀念有待加強／Good';
  let fittedNote = fitTextInBox(noteStr, cardW - 52, 44, 12.5, 10);
  fill(158, 96, 108);
  textSize(fittedNote.fontSize);
  textLeading(fittedNote.fontSize * 1.35);
  textStyle(NORMAL);
  text(fittedNote.text, cardX, cardY + cardH / 2 - 34);
  pop();
}

function drawStage5QuizCard() {
  if (!stage5ActiveQuestion) return;

  let cardW = min(width * 0.92, 660);
  let cardH = min(height * 0.78, 495);
  let cardX = width / 2;
  let cardY = height / 2 + 24;

  push();
  textAlign(CENTER, CENTER);
  drawingContext.shadowBlur = 16;
  drawingContext.shadowColor = 'rgba(218, 124, 140, 0.25)';
  stroke(214, 126, 138);
  strokeWeight(3);
  fill(255, 251, 247, 252);
  rect(cardX, cardY, cardW, cardH, 28);
  drawingContext.shadowBlur = 0;

  let qTitleSize = getFittedSingleLineSize(stage5Title, cardW - 48, 20, 14);
  noStroke();
  fill(192, 68, 94);
  textSize(qTitleSize);
  textStyle(BOLD);
  text(stage5Title, cardX, cardY - cardH / 2 + 34);

  let progStr = '作答進度 ' + (stage5CurrentIndex + 1) + ' / ' + STAGE5_TOTAL_QUESTIONS + ' 題（每題 10 分）・點選圈圈作答';
  let fittedProg = fitTextInBox(progStr, cardW - 52, 34, 13.5, 10.5);
  fill(164, 96, 110);
  textSize(fittedProg.fontSize);
  textLeading(fittedProg.fontSize * 1.3);
  textStyle(BOLD);
  text(fittedProg.text, cardX, cardY - cardH / 2 + 62);

  let fittedQ = fitTextInBox(stage5ActiveQuestion.q, cardW - 64, 62, 16, 12.5);
  fill(96, 52, 62);
  textSize(fittedQ.fontSize);
  textLeading(fittedQ.fontSize * 1.38);
  textStyle(BOLD);
  text(fittedQ.text, cardX, cardY - cardH / 2 + 108);

  let rowW = max(180, cardW - 64);
  let rowH = 54;
  let startY = cardY - cardH / 2 + 188;
  let gapY = 66;

  for (let i = 0; i < stage5ActiveQuestion.options.length; i++) {
    let btn = stage5RadioOptionBtns[i];
    btn.w = rowW;
    btn.h = rowH;
    btn.x = cardX;
    btn.y = startY + i * gapY;

    let isHover = stage5FeedbackTimer <= 0 && isPointInsideButton(mouseX, mouseY, btn);
    let isPicked = stage5SelectedOptionIdx === i;

    push();
    translate(btn.x, btn.y);
    stroke(isPicked ? color(204, 72, 98) : color(228, 178, 188));
    strokeWeight(isPicked ? 2.4 : 1.6);
    fill(
      isPicked
        ? color(255, 228, 234)
        : (isHover ? color(255, 244, 246) : color(255, 250, 248))
    );
    rect(0, 0, btn.w, btn.h, 14);

    let circleX = -btn.w / 2 + 26;
    let circleR = 20;
    stroke(isPicked ? color(198, 62, 90) : color(186, 178, 182));
    strokeWeight(2.2);
    fill(255, 255, 255);
    circle(circleX, 0, circleR);

    if (isPicked) {
      noStroke();
      fill(stage5FeedbackIsCorrect ? color(72, 168, 112) : color(214, 76, 98));
      circle(circleX, 0, circleR * 0.52);
    }

    let textLeftX = circleX + 20;
    let maxOptionTextW = max(60, btn.w / 2 - 14 - textLeftX);
    let optText = stage5ActiveQuestion.options[i];
    let optFontSize = getFittedSingleLineSize(optText, maxOptionTextW, 15, 11);

    noStroke();
    fill(92, 54, 64);
    textSize(optFontSize);
    textStyle(isPicked ? BOLD : NORMAL);
    textAlign(LEFT, CENTER);
    text(optText, textLeftX, 1);
    pop();
  }

  if (stage5FeedbackTimer > 0 && stage5FeedbackText.length > 0) {
    let fbFontSize = getFittedSingleLineSize(stage5FeedbackText, cardW - 48, 14.5, 11);
    noStroke();
    fill(stage5FeedbackIsCorrect ? color(48, 138, 86) : color(192, 54, 78));
    textSize(fbFontSize);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text(stage5FeedbackText, cardX, cardY + cardH / 2 - 22);
  }

  pop();
}

function drawStage5FullScreenSummary() {
  let layout = getStage5SummaryLayout();
  let starCardSpec = getStarRewardCardSpec(starScore);
  let quizCardSpec = getStage5ScoreCardSpec(stage5Gender, stage5Score, stage5CorrectCount);

  stage5DownloadFirstCardBtn = { x: 0, y: 0, w: 0, h: 0 };
  stage5DownloadSecondCardBtn = { x: 0, y: 0, w: 0, h: 0 };
  stage5FirstCardHitBox = { x: 0, y: 0, w: 0, h: 0 };
  stage5SecondCardHitBox = { x: 0, y: 0, w: 0, h: 0 };

  push();
  textAlign(CENTER, CENTER);
  rectMode(CENTER);

  noStroke();
  let bgGrad = drawingContext.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#ffeef4');
  bgGrad.addColorStop(0.5, '#ffe0eb');
  bgGrad.addColorStop(1, '#ffd1e2');
  drawingContext.fillStyle = bgGrad;
  rect(width / 2, height / 2, width, height);

  for (let dec of stage5SummaryDecorItems) {
    dec.display();
  }

  let topRightW = min(150, width * 0.22);
  let topRightH = min(176, height * 0.25);
  let topRightX = width - topRightW / 2 - 20;
  let topRightY = 20 + topRightH / 2;

  let headerStr = '第五關結算・' + stage5Title + '（' + stage5Score + ' 分）';
  let headerSize = getFittedSingleLineSize(headerStr, width * 0.62, 18, 12);
  noStroke();
  fill(184, 62, 90);
  textSize(headerSize);
  textStyle(BOLD);
  text(headerStr, layout.centerX, layout.topTitleY);

  let correctStr = '答對題數：' + stage5CorrectCount + ' / ' + STAGE5_TOTAL_QUESTIONS + ' 題';
  let correctSize = getFittedSingleLineSize(correctStr, width * 0.65, 28, 18);
  fill(142, 38, 66);
  textSize(correctSize);
  textStyle(BOLD);
  text(correctStr, layout.centerX, layout.correctCountY);

  for (let st of stage5SummaryStars) {
    drawSummaryStarItem(st.x, st.y, st.scale);
  }
  if (starScore === 0) {
    let noStarStr = '（前四關累計 0 顆星星）';
    let noStarSize = getFittedSingleLineSize(noStarStr, width * 0.6, 13.5, 11);
    fill(164, 88, 106);
    textSize(noStarSize);
    textStyle(NORMAL);
    text(noStarStr, layout.centerX, layout.starRowY);
  }

  if (stage5SummaryPhase === 'big_star_pop') {
    drawStage5BigStar(layout.centerX, layout.centerStageY, stage5BigStarScale, 255);
  } else if (stage5SummaryPhase === 'big_star_explode') {
    let fadeAlpha = max(0, 255 - stage5SummaryTimer * 18);
    drawStage5BigStar(layout.centerX, layout.centerStageY, stage5BigStarScale, fadeAlpha);
  }
  drawStage5BigStarExplosionParticles();

  let centerCardW = min(310, width * 0.56);
  let centerCardH = min(320, height * 0.42);
  let dlBtnW = min(132, max(96, width * 0.24));
  let dlBtnH = 30;

  if (stage5SummaryPhase === 'first_card') {
    let t = stage5FirstCardMoveProgress;
    let easeT = 1 - pow(1 - t, 3);
    let curX = lerp(layout.centerX, topRightX, easeT);
    let curY = lerp(layout.centerStageY, topRightY, easeT);
    let curW = lerp(centerCardW, topRightW, easeT);
    let curH = lerp(centerCardH, topRightH, easeT);
    let curScale = stage5FirstCardPopScale;

    push();
    translate(curX, curY);
    scale(curScale);
    drawSingleRewardPngCard(
      0,
      0,
      curW,
      curH,
      starCardSpec,
      '星星卡片・' + starCardSpec.label + '（點一下放大）',
      starCardSpec.rangeText
    );
    pop();

    stage5FirstCardHitBox = {
      x: curX,
      y: curY,
      w: curW * curScale,
      h: curH * curScale
    };

    drawCardDownloadButton(
      stage5DownloadFirstCardBtn,
      curX,
      curY + (curH * curScale) / 2 + 18,
      dlBtnW,
      dlBtnH,
      '儲存下載'
    );
  } else if (stage5SummaryPhase === 'second_card') {
    drawSingleRewardPngCard(
      topRightX,
      topRightY,
      topRightW,
      topRightH,
      starCardSpec,
      starCardSpec.label + '（點一下放大）',
      starCardSpec.rangeText
    );

    stage5FirstCardHitBox = {
      x: topRightX,
      y: topRightY,
      w: topRightW,
      h: topRightH
    };

    drawCardDownloadButton(
      stage5DownloadFirstCardBtn,
      topRightX,
      topRightY + topRightH / 2 + 16,
      min(topRightW, 118),
      28,
      '儲存下載'
    );

    let secScale = max(0.05, stage5SecondCardPopScale);
    let secCenterY = layout.centerStageY - 10;

    push();
    translate(layout.centerX, secCenterY);
    scale(secScale);
    drawSingleRewardPngCard(
      0,
      0,
      centerCardW,
      centerCardH,
      quizCardSpec,
      '第五關卡片・' + quizCardSpec.label + '（點一下放大）',
      quizCardSpec.rangeText
    );
    pop();

    stage5SecondCardHitBox = {
      x: layout.centerX,
      y: secCenterY,
      w: centerCardW * secScale,
      h: centerCardH * secScale
    };

    drawCardDownloadButton(
      stage5DownloadSecondCardBtn,
      layout.centerX,
      secCenterY + (centerCardH * secScale) / 2 + 18,
      dlBtnW,
      dlBtnH,
      '儲存下載'
    );
  }

  if (stage5DownloadToastTimer > 0 && stage5DownloadToastText.length > 0) {
    let toastW = min(width * 0.72, 340);
    let toastH = 34;
    let toastY = max(24, layout.topTitleY - 26);
    let toastFs = getFittedSingleLineSize(stage5DownloadToastText, toastW - 18, 13, 10.5);
    push();
    stroke(196, 84, 108);
    strokeWeight(1.8);
    fill(255, 252, 248, 248);
    rect(layout.centerX, toastY, toastW, toastH, 17);
    noStroke();
    fill(142, 38, 66);
    textSize(toastFs);
    textStyle(BOLD);
    text(stage5DownloadToastText, layout.centerX, toastY + 1);
    pop();
  }

  let btnY = height - 42;
  let sBtnW = min(168, (width - 80) / 2);
  let sBtnH = 42;
  let sBtnGap = 24;

  stage5SummaryMapBtn.w = sBtnW;
  stage5SummaryMapBtn.h = sBtnH;
  stage5SummaryMapBtn.x = layout.centerX - (sBtnW / 2 + sBtnGap / 2);
  stage5SummaryMapBtn.y = btnY;

  stage5SummaryRetryBtn.w = sBtnW;
  stage5SummaryRetryBtn.h = sBtnH;
  stage5SummaryRetryBtn.x = layout.centerX + (sBtnW / 2 + sBtnGap / 2);
  stage5SummaryRetryBtn.y = btnY;

  let hoverMap = isPointInsideButton(mouseX, mouseY, stage5SummaryMapBtn);
  let hoverRetry = isPointInsideButton(mouseX, mouseY, stage5SummaryRetryBtn);
  let mapBtnFont = getFittedSingleLineSize('返回五關地圖', sBtnW - 14, 14.5, 11);
  let retryBtnFont = getFittedSingleLineSize('再測驗一次', sBtnW - 14, 14.5, 11);

  push();
  translate(stage5SummaryMapBtn.x, stage5SummaryMapBtn.y);
  stroke(212, 112, 128);
  strokeWeight(2.2);
  fill(hoverMap ? color(255, 168, 178) : color(248, 148, 160));
  rect(0, 0, stage5SummaryMapBtn.w, stage5SummaryMapBtn.h, 21);
  noStroke();
  fill(118, 42, 56);
  textSize(mapBtnFont);
  textStyle(BOLD);
  text('返回五關地圖', 0, 1);
  pop();

  push();
  translate(stage5SummaryRetryBtn.x, stage5SummaryRetryBtn.y);
  stroke(214, 126, 138);
  strokeWeight(2.2);
  fill(hoverRetry ? color(255, 236, 228) : color(255, 251, 248));
  rect(0, 0, stage5SummaryRetryBtn.w, stage5SummaryRetryBtn.h, 21);
  noStroke();
  fill(142, 62, 78);
  textSize(retryBtnFont);
  textStyle(BOLD);
  text('再測驗一次', 0, 1);
  pop();

  drawEnlargedSummaryCardOverlay(starCardSpec, quizCardSpec);

  pop();
}

function handleStage5RadioClick(optionIdx) {
  if (!stage5ActiveQuestion || stage5FeedbackTimer > 0) return;

  stage5SelectedOptionIdx = optionIdx;
  let isRight = optionIdx === stage5ActiveQuestion.answerIndex;
  stage5FeedbackIsCorrect = isRight;

  if (isRight) {
    playCorrectDingDongSound();
    stage5Score += STAGE5_POINTS_PER_QUESTION;
    stage5CorrectCount += 1;
    stage5FeedbackText = '叮咚！答對了，獲得 10 分';
  } else {
    playDollDengDengSound();
    triggerScreenShake(20, 9);
    stage5FeedbackText = '這題答錯了（+0 分），繼續下一題吧！';
  }

  stage5FeedbackTimer = 24;
}

function updateStage5FeedbackTransition() {
  if (stage5FeedbackTimer > 0) {
    stage5FeedbackTimer--;
    if (stage5FeedbackTimer === 0) {
      stage5SelectedOptionIdx = -1;
      stage5FeedbackText = '';
      stage5CurrentIndex++;
      if (stage5CurrentIndex >= STAGE5_TOTAL_QUESTIONS) {
        startStage5CompletionSummary();
      } else {
        stage5ActiveQuestion = stage5Queue[stage5CurrentIndex];
      }
    }
  }
}

// --- 第二關作答題相關函式 ---

function drawStage2Screen() {
  drawStage2Backdrop();

  let groundTopY = getStage2GroundTopY();
  drawStage2Platform(groundTopY, STAGE2_PLATFORM_H);

  if (activeQuestion === null && answeredCount < STAGE2_TOTAL_QUESTIONS) {
    updateStage2Player(groundTopY);
    updateStage2FallingItems(groundTopY);
  }

  for (let item of fallingItems) {
    item.display();
  }

  drawStage2Player();
  drawLargeStarScoreHud(answeredCount, STAGE2_TOTAL_QUESTIONS);

  if (activeQuestion !== null) {
    drawTrueFalseQuestionModal();
  }
}

function drawStage2Backdrop() {
  if (stage2BgLoaded && stage2BgImg && stage2BgImg.width > 0) {
    let coverScale = max(width / stage2BgImg.width, height / stage2BgImg.height);
    let drawW = stage2BgImg.width * coverScale;
    let drawH = stage2BgImg.height * coverScale;
    push();
    translate(width / 2, height / 2);
    noTint();
    image(stage2BgImg, 0, 0, drawW, drawH);
    pop();
  } else {
    push();
    noStroke();
    let grad = drawingContext.createLinearGradient(0, 0, 0, height);
    grad.addColorStop(0, '#ffeef3');
    grad.addColorStop(0.55, '#ffe2ea');
    grad.addColorStop(1, '#ffd4e0');
    drawingContext.fillStyle = grad;
    rect(width / 2, height / 2, width, height);

    fill(255, 198, 214, 95);
    circle(width * 0.14, height * 0.22, min(width, height) * 0.24);
    fill(255, 214, 224, 110);
    circle(width * 0.86, height * 0.26, min(width, height) * 0.22);
    fill(255, 188, 206, 85);
    circle(width * 0.25, height * 0.68, min(width, height) * 0.19);
    circle(width * 0.78, height * 0.65, min(width, height) * 0.2);

    for (let shape of pinkBgShapes) {
      shape.display();
    }
    pop();
  }
}

function drawStage2Platform(groundTopY, platformH) {
  push();
  rectMode(CORNER);
  noStroke();
  fill(248, 178, 196);
  rect(0, groundTopY, width, platformH);

  fill(218, 118, 144);
  rect(0, groundTopY, width, 10);

  fill(128, 44, 64);
  textAlign(CENTER, CENTER);
  textSize(13.5);
  textStyle(BOLD);
  text('碰到星星答題（叮）｜ 碰到人偶扣星星（登登）', width / 2, groundTopY + 24);
  pop();

  drawPlatformDirectionalControls(groundTopY, platformH, true);
}

function updateStage2Player(groundTopY) {
  let moveSpeed = 5.4;
  let jumpVelocity = -13.8;
  let gravity = 0.62;

  let goLeft = touchLeftHeld || keyIsDown(LEFT_ARROW) || keyIsDown(65);
  let goRight = touchRightHeld || keyIsDown(RIGHT_ARROW) || keyIsDown(68);
  let jumpPressed = consumePlatformJumpTrigger() || keyIsDown(UP_ARROW) || keyIsDown(87) || keyIsDown(32);

  player.vx = 0;
  if (goLeft) {
    player.vx = -moveSpeed;
    player.facing = -1;
  }
  if (goRight) {
    player.vx = moveSpeed;
    player.facing = 1;
  }
  if (jumpPressed && player.onGround) {
    player.vy = jumpVelocity;
    player.onGround = false;
  }

  player.vy += gravity;
  player.x += player.vx;
  player.y += player.vy;

  player.x = constrain(player.x, player.w / 2 + 10, width - player.w / 2 - 10);

  if (player.y + player.h / 2 >= groundTopY) {
    player.y = groundTopY - player.h / 2;
    player.vy = 0;
    player.onGround = true;
  }

  if (player.invulnTimer > 0) {
    player.invulnTimer--;
  }
}

function updateStage2FallingItems(groundTopY) {
  fallSpawnTimer--;
  if (fallSpawnTimer <= 0) {
    let spawnType = random() < 0.65 ? 'star' : 'drop';
    fallingItems.push(new FallingEntity(spawnType));
    fallSpawnTimer = 62;
  }

  for (let i = fallingItems.length - 1; i >= 0; i--) {
    let item = fallingItems[i];
    item.update();

    let hitDist = dist(player.x, player.y, item.x, item.y);
    let hitThreshold = (player.w + item.size) * 0.44;

    if (hitDist <= hitThreshold) {
      if (item.type === 'star') {
        playStarDingSound();
        fallingItems.splice(i, 1);
        triggerNextStage2Question();
        return;
      } else {
        playDollDengDengSound();
        fallingItems.splice(i, 1);
        if (player.invulnTimer <= 0) {
          starScore = max(0, starScore - 1);
          player.invulnTimer = 35;
          triggerScreenShake(22, 11);
          if (hasEarnedStar && starScore <= 0) {
            returnToSecondPage();
            return;
          }
        }
        continue;
      }
    }

    if (item.y - item.size / 2 > groundTopY + 20) {
      fallingItems.splice(i, 1);
    }
  }
}

function triggerNextStage2Question() {
  if (stage2QuestionQueue.length === 0) {
    buildShuffledStage2Queue();
  }
  let qIndex = stage2QuestionQueue.shift();
  if (qIndex === lastQuestionIndex && stage2QuestionQueue.length > 0) {
    let altIndex = stage2QuestionQueue.shift();
    stage2QuestionQueue.push(qIndex);
    qIndex = altIndex;
  }
  lastQuestionIndex = qIndex;
  activeQuestion = {
    index: qIndex,
    data: stage2Questions[qIndex]
  };
  player.vx = 0;
}

function drawStage2Player() {
  push();
  translate(player.x, player.y);
  if (player.invulnTimer > 0 && floor(frameCount / 4) % 2 === 0) {
    tint(255, 160);
  }
  scale(player.facing, 1);
  let walkBob = abs(player.vx) > 0.1 && player.onGround ? sin(frameCount * 0.35) * 4 : 0;
  translate(0, walkBob);

  if (playerWalkLoaded && playerWalkImg && playerWalkImg.width > 0) {
    let ratio = min(player.w / playerWalkImg.width, player.h / playerWalkImg.height);
    image(playerWalkImg, 0, 0, playerWalkImg.width * ratio, playerWalkImg.height * ratio);
  } else {
    stroke(152, 62, 82);
    strokeWeight(2.5);
    fill(255, 224, 232);
    circle(0, -8, 38);
    fill(198, 76, 102);
    rect(0, 18, 28, 24, 10);
    noStroke();
    fill(92, 34, 48);
    circle(-6, -10, 4);
    circle(6, -10, 4);
    textSize(10.5);
    textStyle(BOLD);
    text('主角走路', 0, 18);
  }
  pop();
}

function drawLargeStarScoreHud(currentCount, totalCount) {
  let hud = getStarHudCenter();
  push();
  drawingContext.shadowBlur = 12;
  drawingContext.shadowColor = 'rgba(208, 108, 128, 0.28)';
  stroke(212, 112, 128);
  strokeWeight(2.6);
  fill(255, 251, 247, 250);
  rect(hud.x, hud.y, hud.w, hud.h, 28);
  drawingContext.shadowBlur = 0;

  noStroke();
  fill(172, 54, 80);
  textSize(20);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text('★ 星星：' + starScore + ' 顆  (' + currentCount + '/' + totalCount + ')', hud.x, hud.y + 1);
  pop();
}

function drawTrueFalseQuestionModal() {
  push();
  textAlign(CENTER, CENTER);
  noStroke();
  fill(120, 78, 84, 130);
  rect(width / 2, height / 2, width, height);

  let modalW = min(width * 0.9, 540);
  let modalH = min(height * 0.68, 340);
  let modalX = width / 2;
  let modalY = height / 2;

  stroke(214, 126, 138);
  strokeWeight(3);
  fill(255, 251, 247);
  rect(modalX, modalY, modalW, modalH, 28);

  noStroke();
  fill(196, 82, 104);
  textSize(19);
  textStyle(BOLD);
  text(
    '是非題（第 ' + (answeredCount + 1) + ' / ' + STAGE2_TOTAL_QUESTIONS + ' 題）',
    modalX,
    modalY - modalH / 2 + 38
  );

  let fitted = fitTextInBox(activeQuestion.data.q, modalW - 56, modalH - 155, 16, 13);
  fill(112, 68, 76);
  textSize(fitted.fontSize);
  textLeading(fitted.fontSize * 1.48);
  textStyle(NORMAL);
  text(fitted.text, modalX, modalY - 16);

  trueAnswerBtn.w = min(modalW * 0.34, 150);
  trueAnswerBtn.h = 44;
  trueAnswerBtn.x = modalX - modalW * 0.2;
  trueAnswerBtn.y = modalY + modalH / 2 - 54;

  falseAnswerBtn.w = min(modalW * 0.34, 150);
  falseAnswerBtn.h = 44;
  falseAnswerBtn.x = modalX + modalW * 0.2;
  falseAnswerBtn.y = modalY + modalH / 2 - 54;

  let hoverTrue = isPointInsideButton(mouseX, mouseY, trueAnswerBtn);
  let hoverFalse = isPointInsideButton(mouseX, mouseY, falseAnswerBtn);

  push();
  translate(trueAnswerBtn.x, trueAnswerBtn.y);
  stroke(196, 96, 116);
  strokeWeight(2.2);
  fill(hoverTrue ? color(255, 178, 190) : color(250, 154, 168));
  rect(0, 0, trueAnswerBtn.w, trueAnswerBtn.h, 22);
  noStroke();
  fill(108, 36, 50);
  textSize(15);
  textStyle(BOLD);
  text('是（O）', 0, 1);
  pop();

  push();
  translate(falseAnswerBtn.x, falseAnswerBtn.y);
  stroke(214, 126, 138);
  strokeWeight(2.2);
  fill(hoverFalse ? color(255, 236, 228) : color(255, 248, 244));
  rect(0, 0, falseAnswerBtn.w, falseAnswerBtn.h, 22);
  noStroke();
  fill(142, 62, 78);
  textSize(15);
  textStyle(BOLD);
  text('非（X）', 0, 1);
  pop();

  pop();
}

function submitTrueFalseAnswer(userChoice) {
  if (!activeQuestion) return;

  let isRight = userChoice === activeQuestion.data.answer;
  if (isRight) {
    playCorrectDingDongSound();
    starScore += 1;
    hasEarnedStar = true;
  } else {
    playDollDengDengSound();
    triggerScreenShake(22, 11);
  }

  answeredCount += 1;
  activeQuestion = null;

  if (answeredCount >= STAGE2_TOTAL_QUESTIONS) {
    completedStages[1] = true;
    unlockedStageIndex = max(unlockedStageIndex, 2);
    isPlayingStage2 = false;
    selectedStageIndex = null;
    isPlayingStage3 = true;
    initStage3Game();
  }
}

// --- 第三關作答題相關函式 ---

function drawStage3Screen() {
  drawStage3Backdrop();

  let groundTopY = getStage3GroundTopY();
  drawStage3Platform(groundTopY, STAGE3_PLATFORM_H);

  updateStage3Chests(groundTopY);
  updateStage3FlyingStars();

  if (activeChoiceQuestion === null && stage3AnsweredCount < STAGE3_TOTAL_QUESTIONS) {
    updateStage3Player(groundTopY);
    checkStage3ChestInteractions();
    checkStage3NpcCollision();
  }

  for (let chest of stage3Chests) {
    drawStage3Chest(chest);
  }

  drawStage3Npc();
  drawStage3Player();
  drawLargeStarScoreHud(stage3AnsweredCount, STAGE3_TOTAL_QUESTIONS);

  for (let fs of flyingStars) {
    drawFlyingStar(fs);
  }

  if (chestToastTimer > 0 && chestToastText.length > 0) {
    drawChestToastBanner();
    chestToastTimer--;
  }

  if (activeChoiceQuestion !== null) {
    drawStage3ChoiceModal();
  }
}

function drawStage3Backdrop() {
  let groundTopY = getStage3GroundTopY();
  if (stage3BgLoaded && stage3BgImg && stage3BgImg.width > 0) {
    let scaleY = groundTopY / stage3BgImg.height;
    let tileW = max(240, stage3BgImg.width * scaleY);
    let offset = ((stage3BgScrollX % tileW) + tileW) % tileW;

    push();
    imageMode(CORNER);
    noTint();
    noStroke();
    for (let x = -offset - tileW; x < width + tileW; x += tileW) {
      image(stage3BgImg, x, 0, tileW, groundTopY);
    }
    pop();
  } else {
    push();
    noStroke();
    let grad = drawingContext.createLinearGradient(0, 0, 0, groundTopY);
    grad.addColorStop(0, '#fff0f5');
    grad.addColorStop(0.55, '#ffe3ec');
    grad.addColorStop(1, '#ffd5e3');
    drawingContext.fillStyle = grad;
    rect(width / 2, groundTopY / 2, width, groundTopY);
    pop();
  }
}

function drawStage3Platform(groundTopY, platformH) {
  push();
  rectMode(CORNER);
  noStroke();
  fill(244, 170, 190);
  rect(0, groundTopY, width, platformH);

  fill(210, 108, 136);
  rect(0, groundTopY, width, 10);

  fill(120, 38, 58);
  textAlign(CENTER, CENTER);
  textSize(13.5);
  textStyle(BOLD);
  text('二選一大星星只能碰一個（叮），再靠近關主完成 3 題選擇題', width / 2, groundTopY + 24);
  pop();

  drawPlatformDirectionalControls(groundTopY, platformH, true);
}

function updateStage3Chests(groundTopY) {
  let midBaseY = constrain(height * 0.5, 185, groundTopY - 125);
  let centerSpreadX = min(140, width * 0.17);

  for (let i = 0; i < stage3Chests.length; i++) {
    let chest = stage3Chests[i];
    chest.baseX = width / 2 + (i === 0 ? -centerSpreadX : centerSpreadX);
    chest.baseY = midBaseY;
    chest.x = chest.baseX;
    chest.y = chest.baseY + sin(frameCount * 0.045 + chest.bobPhase) * chest.bobAmp;
  }
}

function updateStage3FlyingStars() {
  let hud = getStarHudCenter();
  let targetHudPos = { x: hud.x - hud.w * 0.34, y: hud.y };

  for (let i = flyingStars.length - 1; i >= 0; i--) {
    let fs = flyingStars[i];
    fs.progress = min(1, fs.progress + fs.speed);
    let t = fs.progress;
    let easeT = 1 - pow(1 - t, 3);

    if (fs.mode === 'toHud') {
      let arcLift = sin(t * PI) * -55;
      fs.x = lerp(fs.startX, targetHudPos.x, easeT);
      fs.y = lerp(fs.startY, targetHudPos.y, easeT) + arcLift;
      if (t >= 1) {
        starScore += 1;
        hasEarnedStar = true;
        flyingStars.splice(i, 1);
      }
    } else {
      let targetChest = stage3Chests[fs.chestIndex];
      let destX = targetChest ? targetChest.x : fs.targetX;
      let destY = targetChest ? targetChest.y - 4 : fs.targetY;
      let arcLift = sin(t * PI) * -35;
      fs.x = lerp(fs.startX, destX, easeT);
      fs.y = lerp(fs.startY, destY, easeT) + arcLift;

      if (t >= 1) {
        if (targetChest) {
          targetChest.closedByPenalty = true;
        }
        playDollDengDengSound();
        starScore = max(0, starScore - 1);
        triggerScreenShake(22, 11);
        flyingStars.splice(i, 1);

        if (hasEarnedStar && starScore <= 0) {
          returnToSecondPage();
          return;
        }
      }
    }
  }
}

function drawFlyingStar(fs) {
  push();
  translate(fs.x, fs.y);
  rotate(frameCount * 0.14);
  let outerR = 16;
  let innerR = 7.4;
  drawingContext.shadowBlur = 12;
  drawingContext.shadowColor = 'rgba(255, 200, 40, 0.75)';
  noStroke();
  fill(255, 218, 84);
  beginShape();
  for (let i = 0; i < 10; i++) {
    let angle = -HALF_PI + (i * PI) / 5;
    let r = i % 2 === 0 ? outerR : innerR;
    vertex(cos(angle) * r, sin(angle) * r);
  }
  endShape(CLOSE);
  drawingContext.shadowBlur = 0;
  pop();
}

function updateStage3Player(groundTopY) {
  let moveSpeed = 5.6;
  let jumpVelocity = -13.8;
  let gravity = 0.62;

  let goLeft = touchLeftHeld || keyIsDown(LEFT_ARROW) || keyIsDown(65);
  let goRight = touchRightHeld || keyIsDown(RIGHT_ARROW) || keyIsDown(68);
  let jumpPressed = consumePlatformJumpTrigger() || keyIsDown(UP_ARROW) || keyIsDown(87) || keyIsDown(32);

  stage3Player.vx = 0;
  if (goLeft) {
    stage3Player.vx = -moveSpeed;
    stage3Player.facing = -1;
  }
  if (goRight) {
    stage3Player.vx = moveSpeed;
    stage3Player.facing = 1;
  }
  if (jumpPressed && stage3Player.onGround) {
    stage3Player.vy = jumpVelocity;
    stage3Player.onGround = false;
  }

  stage3Player.vy += gravity;
  stage3Player.x += stage3Player.vx;
  stage3Player.y += stage3Player.vy;
  stage3BgScrollX += stage3Player.vx * 0.65;

  stage3Player.x = constrain(stage3Player.x, stage3Player.w / 2 + 10, width - stage3Player.w / 2 - 10);

  if (stage3Player.y + stage3Player.h / 2 >= groundTopY) {
    stage3Player.y = groundTopY - stage3Player.h / 2;
    stage3Player.vy = 0;
    stage3Player.onGround = true;
  }
}

function triggerStage3Chest(chestIndex) {
  if (anyChestTouched) return;
  let chest = stage3Chests[chestIndex];
  if (!chest || chest.opened) return;

  playStarDingSound();
  anyChestTouched = true;
  chest.opened = true;
  for (let other of stage3Chests) {
    other.opened = true;
  }

  if (chest.loot === 'star') {
    flyingStars.push({
      mode: 'toHud',
      chestIndex: chestIndex,
      startX: chest.x,
      startY: chest.y - 12,
      x: chest.x,
      y: chest.y - 12,
      targetX: 0,
      targetY: 0,
      progress: 0,
      speed: 0.032
    });
    chestToastText = '叮！獲得星星，星星正飛往右上角計分';
    chestToastTimer = 95;
  } else {
    let hud = getStarHudCenter();
    flyingStars.push({
      mode: 'toChest',
      chestIndex: chestIndex,
      startX: hud.x - hud.w * 0.34,
      startY: hud.y,
      x: hud.x - hud.w * 0.34,
      y: hud.y,
      targetX: chest.x,
      targetY: chest.y,
      progress: 0,
      speed: 0.034
    });
    chestToastText = '叮！觸發懲罰，一顆星星跑進大星星並收起';
    chestToastTimer = 95;
  }
}

function checkStage3ChestInteractions() {
  if (anyChestTouched) return;
  for (let i = 0; i < stage3Chests.length; i++) {
    let chest = stage3Chests[i];
    if (!chest.opened) {
      let d = dist(stage3Player.x, stage3Player.y, chest.x, chest.y);
      if (d <= 72) {
        triggerStage3Chest(i);
        return;
      }
    }
  }
}

function checkStage3NpcCollision() {
  if (hasTriggeredNpcQuiz || activeChoiceQuestion !== null) return;
  if (stage3AnsweredCount >= STAGE3_TOTAL_QUESTIONS) return;

  let d = dist(stage3Player.x, stage3Player.y, stage3Npc.x, stage3Npc.y);
  if (d <= (stage3Player.w + stage3Npc.w) * 0.46) {
    hasTriggeredNpcQuiz = true;
    stage3Player.vx = 0;
    presentNextStage3ChoiceQuestion();
  }
}

function presentNextStage3ChoiceQuestion() {
  if (stage3AnsweredCount >= STAGE3_TOTAL_QUESTIONS) return;
  if (stage3QuestionQueue.length === 0) {
    buildShuffledStage3Queue();
  }
  let qIdx = stage3QuestionQueue.shift();
  let rawQ = stage3ChoiceQuestions[qIdx];
  let shuffled = buildShuffledLabeledOptions(rawQ.options, rawQ.answerIndex);

  activeChoiceQuestion = {
    index: qIdx,
    data: {
      q: rawQ.q,
      options: shuffled.options,
      answerIndex: shuffled.answerIndex
    }
  };
}

function drawFourPointSparkle(sx, sy, r) {
  push();
  translate(sx, sy);
  noStroke();
  fill(255, 214, 24);
  beginShape();
  vertex(0, -r);
  quadraticVertex(0, 0, r, 0);
  quadraticVertex(0, 0, 0, r);
  quadraticVertex(0, 0, -r, 0);
  quadraticVertex(0, 0, 0, -r);
  endShape(CLOSE);
  pop();
}

// 自訂函式：第三關二選一「大星星」繪製（無中間文字、無邊框）
function drawStage3BigStarItem(x, y, bw, bh, isDimmed, isOpened, phase = 0) {
  push();
  translate(x, y);

  if (!isDimmed && !isOpened) {
    let pulse = 0.92 + sin(frameCount * 0.1 + phase) * 0.14;
    drawFourPointSparkle(-bw * 0.54, -bh * 0.48, 7.2 * pulse);
    drawFourPointSparkle(0, -bh * 0.68, 9.0 * pulse);
    drawFourPointSparkle(bw * 0.54, -bh * 0.45, 7.2 * pulse);
  }

  let scaleFactor = isOpened ? 1.12 : (isDimmed ? 0.92 : 1.0 + sin(frameCount * 0.08 + phase) * 0.05);
  scale(scaleFactor);

  let outerR = min(bw, bh) * 0.5;
  let innerR = outerR * 0.46;

  drawingContext.shadowBlur = isDimmed ? 4 : 20;
  drawingContext.shadowColor = isDimmed ? 'rgba(180, 140, 60, 0.25)' : 'rgba(255, 200, 32, 0.8)';

  noStroke();
  fill(isDimmed ? color(214, 184, 118) : color(255, 216, 68));

  beginShape();
  for (let i = 0; i < 10; i++) {
    let angle = -HALF_PI + (i * PI) / 5;
    let r = i % 2 === 0 ? outerR : innerR;
    vertex(cos(angle) * r, sin(angle) * r);
  }
  endShape(CLOSE);

  drawingContext.shadowBlur = 0;
  pop();
}

function drawStage3Chest(chest) {
  let isDimmed = anyChestTouched || chest.opened;
  let isOpened = chest.opened && !chest.closedByPenalty && chest.loot === 'star';
  drawStage3BigStarItem(chest.x, chest.y, chest.w, chest.h, isDimmed, isOpened, chest.bobPhase);
}

function drawStage3Player() {
  push();
  translate(stage3Player.x, stage3Player.y);
  scale(stage3Player.facing, 1);
  let walkBob = abs(stage3Player.vx) > 0.1 && stage3Player.onGround ? sin(frameCount * 0.35) * 4 : 0;
  translate(0, walkBob);

  if (player2Loaded && player2Img && player2Img.width > 0) {
    let ratio = min(stage3Player.w / player2Img.width, stage3Player.h / player2Img.height);
    image(player2Img, 0, 0, player2Img.width * ratio, player2Img.height * ratio);
  } else {
    stroke(152, 62, 82);
    strokeWeight(2.5);
    fill(255, 224, 232);
    circle(0, -8, 40);
    fill(244, 132, 156);
    rect(0, 18, 30, 26, 10);
    noStroke();
    fill(92, 34, 48);
    textSize(10.5);
    textStyle(BOLD);
    text('主角2', 0, 18);
  }
  pop();
}

function drawStage3Npc() {
  push();
  translate(stage3Npc.x, stage3Npc.y);
  let idleBob = sin(frameCount * 0.05) * 3;
  translate(0, idleBob);

  if (gameMasterLoaded && gameMasterImg && gameMasterImg.width > 0) {
    let ratio = min(stage3Npc.w / gameMasterImg.width, stage3Npc.h / gameMasterImg.height);
    image(gameMasterImg, 0, 0, gameMasterImg.width * ratio, gameMasterImg.height * ratio);
  } else {
    stroke(128, 56, 86);
    strokeWeight(2.5);
    fill(255, 214, 168);
    circle(0, -8, 42);
    fill(188, 92, 128);
    rect(0, 18, 32, 26, 10);
    noStroke();
    fill(78, 28, 48);
    textSize(10.5);
    textStyle(BOLD);
    text('遊戲關主', 0, 18);
  }
  pop();
}

function drawChestToastBanner() {
  push();
  let bw = min(width * 0.78, 440);
  let bh = 42;
  let bx = width / 2;
  let by = 104;
  stroke(212, 112, 128);
  strokeWeight(2);
  fill(255, 250, 246, 245);
  rect(bx, by, bw, bh, 21);

  noStroke();
  fill(158, 48, 72);
  textSize(14);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text(chestToastText, bx, by + 1);
  pop();
}

function drawStage3ChoiceModal() {
  push();
  textAlign(CENTER, CENTER);
  noStroke();
  fill(120, 78, 84, 135);
  rect(width / 2, height / 2, width, height);

  let modalW = min(width * 0.92, 600);
  let modalH = min(height * 0.78, 440);
  let modalX = width / 2;
  let modalY = height / 2;

  stroke(214, 126, 138);
  strokeWeight(3);
  fill(255, 251, 247);
  rect(modalX, modalY, modalW, modalH, 28);

  noStroke();
  fill(196, 82, 104);
  textSize(19);
  textStyle(BOLD);
  text(
    '關主選擇題（第 ' + (stage3AnsweredCount + 1) + ' / ' + STAGE3_TOTAL_QUESTIONS + ' 題）',
    modalX,
    modalY - modalH / 2 + 34
  );

  let fittedQ = fitTextInBox(activeChoiceQuestion.data.q, modalW - 56, 76, 15.5, 13);
  fill(112, 68, 76);
  textSize(fittedQ.fontSize);
  textLeading(fittedQ.fontSize * 1.42);
  textStyle(BOLD);
  text(fittedQ.text, modalX, modalY - modalH / 2 + 96);

  let optW = modalW - 72;
  let optH = 42;
  let startOptY = modalY - modalH / 2 + 166;
  let optGap = 52;

  for (let i = 0; i < 4; i++) {
    let btn = choiceOptionBtns[i];
    btn.w = optW;
    btn.h = optH;
    btn.x = modalX;
    btn.y = startOptY + i * optGap;

    let isHover = isPointInsideButton(mouseX, mouseY, btn);
    push();
    translate(btn.x, btn.y);
    stroke(214, 126, 138);
    strokeWeight(2);
    fill(isHover ? color(255, 198, 208) : color(255, 246, 243));
    rect(0, 0, btn.w, btn.h, 16);

    noStroke();
    fill(124, 48, 64);
    textSize(13.5);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text(activeChoiceQuestion.data.options[i], 0, 1);
    pop();
  }

  pop();
}

function submitStage3ChoiceAnswer(optionIdx) {
  if (!activeChoiceQuestion) return;

  let isRight = optionIdx === activeChoiceQuestion.data.answerIndex;
  if (isRight) {
    playCorrectDingDongSound();
    starScore += 1;
    hasEarnedStar = true;
  } else {
    playDollDengDengSound();
    starScore = max(0, starScore - 1);
    triggerScreenShake(22, 11);
  }

  stage3AnsweredCount += 1;
  activeChoiceQuestion = null;

  if (hasEarnedStar && starScore <= 0) {
    returnToSecondPage();
    return;
  }

  if (stage3AnsweredCount < STAGE3_TOTAL_QUESTIONS) {
    presentNextStage3ChoiceQuestion();
  } else {
    completedStages[2] = true;
    unlockedStageIndex = max(unlockedStageIndex, 3);
    isPlayingStage3 = false;
    selectedStageIndex = null;
    isPlayingStage4 = true;
    initStage4Game();
  }
}

// --- 第四關作答題相關函式 ---

function drawStage4RepeatingBackdrop() {
  let groundTopY = getStage4GroundTopY();
  if (stage3BgLoaded && stage3BgImg && stage3BgImg.width > 0) {
    let scaleY = groundTopY / stage3BgImg.height;
    let tileW = max(240, stage3BgImg.width * scaleY);
    let offset = ((stage4BgScrollX % tileW) + tileW) % tileW;

    push();
    imageMode(CORNER);
    noTint();
    noStroke();
    for (let x = -offset - tileW; x < width + tileW; x += tileW) {
      image(stage3BgImg, x, 0, tileW, groundTopY);
    }
    pop();
  } else {
    push();
    noStroke();
    let grad = drawingContext.createLinearGradient(0, 0, 0, groundTopY);
    grad.addColorStop(0, '#fff0f5');
    grad.addColorStop(0.55, '#ffe3ec');
    grad.addColorStop(1, '#ffd5e3');
    drawingContext.fillStyle = grad;
    rect(width / 2, groundTopY / 2, width, groundTopY);
    pop();
  }
}

function drawStage4GameMasterChest(x, bottomY, cw, ch, isTriggered, phase) {
  push();
  let bobY = isTriggered ? 0 : sin(frameCount * 0.05 + phase) * 3;
  translate(x, bottomY - ch / 2 + bobY);
  if (isTriggered) {
    tint(255, 155);
  }

  if (gameMasterLoaded && gameMasterImg && gameMasterImg.width > 0) {
    let ratio = min(cw / gameMasterImg.width, ch / gameMasterImg.height);
    image(gameMasterImg, 0, 0, gameMasterImg.width * ratio, gameMasterImg.height * ratio);
  } else {
    stroke(128, 56, 86);
    strokeWeight(2.5);
    fill(255, 214, 168);
    circle(0, -8, 42);
    fill(188, 92, 128);
    rect(0, 18, 32, 26, 10);
    noStroke();
    fill(78, 28, 48);
    textSize(10.5);
    textStyle(BOLD);
    text('關主1檔', 0, 18);
  }
  pop();
}

function drawStage4PlatformAndFeatures(groundTopY, platformH) {
  push();
  rectMode(CORNER);
  noStroke();
  fill(244, 170, 190);
  rect(0, groundTopY, width, platformH);

  fill(210, 108, 136);
  rect(0, groundTopY, width, 12);

  for (let obs of stage4DropObstacles) {
    let obsScreenX = obs.worldX - stage4BgScrollX;
    if (obsScreenX < -85 || obsScreenX > width + 85) continue;
    let obsScreenY = groundTopY - obs.size / 2 - obs.offsetY;
    drawObstacleDropSprite(obsScreenX, obsScreenY, obs.size, obs.hit);
  }

  for (let chest of stage4Chests) {
    let chestScreenX = chest.worldX - stage4BgScrollX;
    if (chestScreenX < -100 || chestScreenX > width + 100) continue;
    drawStage4GameMasterChest(
      chestScreenX,
      groundTopY,
      chest.w,
      chest.h,
      chest.triggered,
      chest.bobPhase
    );
  }

  fill(120, 38, 58);
  textAlign(CENTER, CENTER);
  textSize(13.5);
  textStyle(BOLD);
  text('自動前進・按 ↑ 跳躍（按兩下二段跳）｜ 閃避障礙物、碰到關主答題', width / 2, groundTopY + 24);
  pop();

  drawPlatformDirectionalControls(groundTopY, platformH, true);
}

function updateStage4Player(groundTopY) {
  let firstJumpVelocity = -13.6;
  let doubleJumpVelocity = -15.4;
  let gravity = 0.62;
  let anchorX = max(115, width * 0.22);

  stage4BgScrollX += STAGE4_AUTO_SCROLL_SPEED;
  stage4Player.vx = STAGE4_AUTO_SCROLL_SPEED;
  stage4Player.facing = 1;

  let jumpKeyPressed =
    consumePlatformJumpTrigger() ||
    keyIsDown(UP_ARROW) ||
    keyIsDown(87) ||
    keyIsDown(32);

  if (jumpKeyPressed && !stage4JumpKeyLatch) {
    stage4JumpKeyLatch = true;
    if (stage4Player.jumpsUsed < stage4Player.maxJumps) {
      stage4Player.vy = stage4Player.jumpsUsed === 0 ? firstJumpVelocity : doubleJumpVelocity;
      stage4Player.jumpsUsed++;
      stage4Player.onGround = false;
    }
  } else if (!jumpKeyPressed) {
    stage4JumpKeyLatch = false;
  }

  let goLeft = touchLeftHeld || keyIsDown(LEFT_ARROW) || keyIsDown(65);
  let goRight = touchRightHeld || keyIsDown(RIGHT_ARROW) || keyIsDown(68);

  let targetX = anchorX;
  if (goLeft) {
    targetX = max(stage4Player.w / 2 + 16, anchorX - 65);
  } else if (goRight) {
    targetX = min(width * 0.42, anchorX + 65);
  }
  stage4Player.x = lerp(stage4Player.x, targetX, 0.14);

  stage4Player.vy += gravity;
  stage4Player.y += stage4Player.vy;

  spawnStage4PlatformFeaturesUpTo(stage4BgScrollX + width * 2.8);

  if (stage4Player.y + stage4Player.h / 2 >= groundTopY) {
    stage4Player.y = groundTopY - stage4Player.h / 2;
    stage4Player.vy = 0;
    stage4Player.onGround = true;
    stage4Player.jumpsUsed = 0;
  }

  if (stage4Player.invulnTimer > 0) {
    stage4Player.invulnTimer--;
  }

  for (let obs of stage4DropObstacles) {
    if (obs.hit) continue;
    let obsScreenX = obs.worldX - stage4BgScrollX;
    let obsScreenY = groundTopY - obs.size / 2 - obs.offsetY;
    if (dist(stage4Player.x, stage4Player.y, obsScreenX, obsScreenY) <= (stage4Player.w + obs.size) * 0.35) {
      obs.hit = true;
      playDollDengDengSound();
      if (stage4Player.invulnTimer <= 0) {
        starScore = max(0, starScore - 1);
        stage4Player.invulnTimer = 35;
        triggerScreenShake(22, 11);
        if (hasEarnedStar && starScore <= 0) {
          returnToSecondPage();
          return;
        }
      }
    }
  }

  for (let chest of stage4Chests) {
    if (chest.triggered) continue;
    let chestScreenX = chest.worldX - stage4BgScrollX;
    let chestScreenY = groundTopY - chest.h / 2;
    if (dist(stage4Player.x, stage4Player.y, chestScreenX, chestScreenY) <= 72) {
      chest.triggered = true;
      stage4Player.vx = 0;
      presentNextStage4Question();
      return;
    }
  }
}

function presentNextStage4Question() {
  if (stage4AnsweredCount >= STAGE4_TOTAL_QUESTIONS || activeStage4Question !== null) return;

  if (!stage4McqDone) {
    let shuffledMcq = buildShuffledLabeledOptions(
      stage4ChoiceQuestion.options,
      stage4ChoiceQuestion.answerIndex
    );
    activeStage4Question = {
      kind: 'mcq',
      data: {
        q: stage4ChoiceQuestion.q,
        options: shuffledMcq.options,
        answerIndex: shuffledMcq.answerIndex
      }
    };
  } else if (!stage4TfDone) {
    activeStage4Question = {
      kind: 'tf',
      data: stage4CircleCrossQuestion
    };
  }
}

function drawStage4Player() {
  push();
  translate(stage4Player.x, stage4Player.y);
  if (stage4Player.invulnTimer > 0 && floor(frameCount / 4) % 2 === 0) {
    tint(255, 160);
  }
  scale(stage4Player.facing, 1);
  let walkBob = stage4Player.onGround ? sin(frameCount * 0.35) * 4 : 0;
  translate(0, walkBob);

  if (player2Loaded && player2Img && player2Img.width > 0) {
    let ratio = min(stage4Player.w / player2Img.width, stage4Player.h / player2Img.height);
    image(player2Img, 0, 0, player2Img.width * ratio, player2Img.height * ratio);
  } else {
    stroke(152, 62, 82);
    strokeWeight(2.5);
    fill(255, 224, 232);
    circle(0, -8, 40);
    fill(244, 132, 156);
    rect(0, 18, 30, 26, 10);
    noStroke();
    fill(92, 34, 48);
    textSize(10.5);
    textStyle(BOLD);
    text('主角2', 0, 18);
  }
  pop();
}

function drawStage4Screen() {
  drawStage4RepeatingBackdrop();

  let groundTopY = getStage4GroundTopY();
  drawStage4PlatformAndFeatures(groundTopY, STAGE4_PLATFORM_H);

  if (activeStage4Question === null && stage4AnsweredCount < STAGE4_TOTAL_QUESTIONS) {
    updateStage4Player(groundTopY);
  }

  drawStage4Player();
  drawLargeStarScoreHud(stage4AnsweredCount, STAGE4_TOTAL_QUESTIONS);

  if (activeStage4Question !== null) {
    if (activeStage4Question.kind === 'mcq') {
      drawStage4ChoiceModal();
    } else {
      drawStage4CircleCrossModal();
    }
  }
}

function drawStage4ChoiceModal() {
  push();
  textAlign(CENTER, CENTER);
  noStroke();
  fill(120, 78, 84, 135);
  rect(width / 2, height / 2, width, height);

  let modalW = min(width * 0.92, 600);
  let modalH = min(height * 0.78, 440);
  let modalX = width / 2;
  let modalY = height / 2;

  stroke(214, 126, 138);
  strokeWeight(3);
  fill(255, 251, 247);
  rect(modalX, modalY, modalW, modalH, 28);

  noStroke();
  fill(196, 82, 104);
  textSize(19);
  textStyle(BOLD);
  text(
    '選擇題（第 ' + (stage4AnsweredCount + 1) + ' / ' + STAGE4_TOTAL_QUESTIONS + ' 題）',
    modalX,
    modalY - modalH / 2 + 34
  );

  let fittedQ = fitTextInBox(activeStage4Question.data.q, modalW - 56, 76, 15.5, 13);
  fill(112, 68, 76);
  textSize(fittedQ.fontSize);
  textLeading(fittedQ.fontSize * 1.42);
  textStyle(BOLD);
  text(fittedQ.text, modalX, modalY - modalH / 2 + 96);

  let optW = modalW - 72;
  let optH = 42;
  let startOptY = modalY - modalH / 2 + 166;
  let optGap = 52;

  for (let i = 0; i < 4; i++) {
    let btn = choiceOptionBtns[i];
    btn.w = optW;
    btn.h = optH;
    btn.x = modalX;
    btn.y = startOptY + i * optGap;

    let isHover = isPointInsideButton(mouseX, mouseY, btn);
    push();
    translate(btn.x, btn.y);
    stroke(214, 126, 138);
    strokeWeight(2);
    fill(isHover ? color(255, 198, 208) : color(255, 246, 243));
    rect(0, 0, btn.w, btn.h, 16);

    noStroke();
    fill(124, 48, 64);
    textSize(13.5);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text(activeStage4Question.data.options[i], 0, 1);
    pop();
  }

  pop();
}

function drawStage4CircleCrossModal() {
  push();
  textAlign(CENTER, CENTER);
  noStroke();
  fill(120, 78, 84, 135);
  rect(width / 2, height / 2, width, height);

  let modalW = min(width * 0.9, 540);
  let modalH = min(height * 0.68, 340);
  let modalX = width / 2;
  let modalY = height / 2;

  stroke(214, 126, 138);
  strokeWeight(3);
  fill(255, 251, 247);
  rect(modalX, modalY, modalW, modalH, 28);

  noStroke();
  fill(196, 82, 104);
  textSize(19);
  textStyle(BOLD);
  text(
    '圈叉是非題（第 ' + (stage4AnsweredCount + 1) + ' / ' + STAGE4_TOTAL_QUESTIONS + ' 題）',
    modalX,
    modalY - modalH / 2 + 38
  );

  let fitted = fitTextInBox(activeStage4Question.data.q, modalW - 56, modalH - 155, 16, 13);
  fill(112, 68, 76);
  textSize(fitted.fontSize);
  textLeading(fitted.fontSize * 1.48);
  textStyle(NORMAL);
  text(fitted.text, modalX, modalY - 16);

  stage4CircleBtn.w = min(modalW * 0.34, 150);
  stage4CircleBtn.h = 46;
  stage4CircleBtn.x = modalX - modalW * 0.2;
  stage4CircleBtn.y = modalY + modalH / 2 - 54;

  stage4CrossBtn.w = min(modalW * 0.34, 150);
  stage4CrossBtn.h = 46;
  stage4CrossBtn.x = modalX + modalW * 0.2;
  stage4CrossBtn.y = modalY + modalH / 2 - 54;

  let hoverCircle = isPointInsideButton(mouseX, mouseY, stage4CircleBtn);
  let hoverCross = isPointInsideButton(mouseX, mouseY, stage4CrossBtn);

  push();
  translate(stage4CircleBtn.x, stage4CircleBtn.y);
  stroke(196, 96, 116);
  strokeWeight(2.2);
  fill(hoverCircle ? color(255, 178, 190) : color(250, 154, 168));
  rect(0, 0, stage4CircleBtn.w, stage4CircleBtn.h, 23);
  noStroke();
  fill(108, 36, 50);
  textSize(17);
  textStyle(BOLD);
  text('圈（○）', 0, 1);
  pop();

  push();
  translate(stage4CrossBtn.x, stage4CrossBtn.y);
  stroke(214, 126, 138);
  strokeWeight(2.2);
  fill(hoverCross ? color(255, 236, 228) : color(255, 248, 244));
  rect(0, 0, stage4CrossBtn.w, stage4CrossBtn.h, 23);
  noStroke();
  fill(142, 62, 78);
  textSize(17);
  textStyle(BOLD);
  text('叉（✕）', 0, 1);
  pop();

  pop();
}

function submitStage4ChoiceAnswer(optionIdx) {
  if (!activeStage4Question || activeStage4Question.kind !== 'mcq') return;

  let isRight = optionIdx === activeStage4Question.data.answerIndex;
  if (isRight) {
    playCorrectDingDongSound();
    starScore += 1;
    hasEarnedStar = true;
  } else {
    playDollDengDengSound();
    starScore = max(0, starScore - 1);
    triggerScreenShake(22, 11);
  }

  stage4McqDone = true;
  stage4AnsweredCount += 1;
  activeStage4Question = null;

  if (hasEarnedStar && starScore <= 0) {
    returnToSecondPage();
    return;
  }

  checkStage4Completion();
}

function submitStage4CircleCrossAnswer(userCircle) {
  if (!activeStage4Question || activeStage4Question.kind !== 'tf') return;

  let isRight = userCircle === activeStage4Question.data.answer;
  if (isRight) {
    playCorrectDingDongSound();
    starScore += 1;
    hasEarnedStar = true;
  } else {
    playDollDengDengSound();
    starScore = max(0, starScore - 1);
    triggerScreenShake(22, 11);
  }

  stage4TfDone = true;
  stage4AnsweredCount += 1;
  activeStage4Question = null;

  if (hasEarnedStar && starScore <= 0) {
    returnToSecondPage();
    return;
  }

  checkStage4Completion();
}

function checkStage4Completion() {
  if (stage4AnsweredCount >= STAGE4_TOTAL_QUESTIONS) {
    completedStages[3] = true;
    unlockedStageIndex = max(unlockedStageIndex, 4);
    isPlayingStage4 = false;
    selectedStageIndex = null;
    initStage5Game();
  }
}

// 自訂函式：繪製星星被扣光返回第二頁面時的提示視窗
function drawStarDepletedModal() {
  push();
  textAlign(CENTER, CENTER);
  noStroke();
  fill(120, 78, 84, 130);
  rect(width / 2, height / 2, width, height);

  let modalW = min(width * 0.84, 420);
  let modalH = 220;
  let modalX = width / 2;
  let modalY = height / 2;

  stroke(214, 126, 138);
  strokeWeight(3);
  fill(255, 251, 247);
  rect(modalX, modalY, modalW, modalH, 28);

  noStroke();
  fill(196, 68, 92);
  textSize(24);
  textStyle(BOLD);
  text('星星被扣光', modalX, modalY - 26);

  starDepletedReturnBtn.w = 156;
  starDepletedReturnBtn.h = 44;
  starDepletedReturnBtn.x = modalX;
  starDepletedReturnBtn.y = modalY + 46;

  let isHoverReturn = isPointInsideButton(mouseX, mouseY, starDepletedReturnBtn);
  push();
  translate(starDepletedReturnBtn.x, starDepletedReturnBtn.y);
  stroke(212, 112, 128);
  strokeWeight(2.2);
  fill(isHoverReturn ? color(255, 168, 178) : color(248, 148, 160));
  rect(0, 0, starDepletedReturnBtn.w, starDepletedReturnBtn.h, 22);
  noStroke();
  fill(118, 42, 56);
  textSize(15);
  textStyle(BOLD);
  text('返回頁面', 0, 1);
  pop();

  pop();
}

// --- 首頁與第二頁面地圖繪製函式 ---

function drawFullScreenBackground() {
  if (bgLoaded && bgImg && bgImg.width > 0) {
    let coverScale = max(width / bgImg.width, height / bgImg.height);
    let drawW = bgImg.width * coverScale;
    let drawH = bgImg.height * coverScale;
    push();
    translate(width / 2, height / 2);
    noTint();
    image(bgImg, 0, 0, drawW, drawH);
    pop();
  } else {
    push();
    noStroke();
    let grad = drawingContext.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#fff5ee');
    grad.addColorStop(0.5, '#ffece6');
    grad.addColorStop(1, '#fbe0d9');
    drawingContext.fillStyle = grad;
    rect(width / 2, height / 2, width, height);
    pop();
  }
}

function drawCozyFullScreenBackdrop() {
  drawFullScreenBackground();
  push();
  noStroke();
  fill(255, 249, 244, 135);
  rect(width / 2, height / 2, width, height);
  pop();
  for (let d of cozyDecors) {
    d.update();
    d.display();
  }
}

function drawTitleBanner(floatOffsetY) {
  let titleX = width / 2;
  let titleY = height * 0.32 + floatOffsetY;
  let bottomY = titleY + 95;

  if (titleLoaded && titleImg && titleImg.width > 0) {
    let maxW = min(width * 0.78, 680);
    let maxH = height * 0.34;
    let ratio = min(maxW / titleImg.width, maxH / titleImg.height);
    let drawW = titleImg.width * ratio;
    let drawH = titleImg.height * ratio;
    push();
    translate(titleX, titleY);
    noTint();
    image(titleImg, 0, 0, drawW, drawH);
    pop();
    bottomY = titleY + drawH / 2 + 22;
  } else {
    push();
    translate(titleX, titleY);
    stroke(214, 120, 134);
    strokeWeight(3.5);
    fill(255, 250, 246);
    rect(0, 0, min(width * 0.78, 520), 110, 28);
    noStroke();
    fill(204, 88, 112);
    textSize(min(width * 0.065, 42));
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text('生理期解憂室', 0, -10);
    fill(150, 105, 112);
    textSize(13);
    textStyle(NORMAL);
    text('尚未找到「生理期解憂室去背.png」圖檔', 0, 26);
    pop();
    bottomY = titleY + 55 + 22;
  }
  return bottomY;
}

function drawMenuButtons(topStartY, floatOffsetY) {
  let btnW = constrain(width * 0.34, 220, 310);
  let btnH = constrain(height * 0.068, 48, 58);
  let gapY = btnH + 16;

  startBtn.x = width / 2;
  startBtn.y = max(topStartY + btnH / 2, height * 0.55 + floatOffsetY);
  startBtn.w = btnW;
  startBtn.h = btnH;

  guideBtn.x = width / 2;
  guideBtn.y = startBtn.y + gapY;
  guideBtn.w = btnW;
  guideBtn.h = btnH;

  let isHoverStart = !showGuideModal && isPointInsideButton(mouseX, mouseY, startBtn);
  let isHoverGuide = !showGuideModal && isPointInsideButton(mouseX, mouseY, guideBtn);

  startBtnScale = lerp(startBtnScale, isHoverStart ? 1.05 : 1.0, 0.15);
  guideBtnScale = lerp(guideBtnScale, isHoverGuide ? 1.05 : 1.0, 0.15);

  let fontSize = constrain(btnH * 0.38, 16, 21);

  push();
  translate(startBtn.x, startBtn.y);
  scale(startBtnScale);
  drawingContext.shadowBlur = 14;
  drawingContext.shadowColor = 'rgba(224, 128, 142, 0.35)';
  stroke(212, 112, 128);
  strokeWeight(2.5);
  fill(isHoverStart ? color(255, 168, 178) : color(248, 148, 160));
  rect(0, 0, startBtn.w, startBtn.h, 24);
  drawingContext.shadowBlur = 0;
  noStroke();
  fill(118, 42, 56);
  textSize(fontSize);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text('遊戲開始', 0, 1);
  pop();

  push();
  translate(guideBtn.x, guideBtn.y);
  scale(guideBtnScale);
  drawingContext.shadowBlur = 12;
  drawingContext.shadowColor = 'rgba(218, 165, 152, 0.28)';
  stroke(218, 134, 146);
  strokeWeight(2.2);
  fill(isHoverGuide ? color(255, 244, 236) : color(255, 251, 247));
  rect(0, 0, guideBtn.w, guideBtn.h, 24);
  drawingContext.shadowBlur = 0;
  noStroke();
  fill(142, 68, 82);
  textSize(fontSize);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text('遊戲說明', 0, 1);
  pop();
}

function drawFullScreenStageMap() {
  drawCozyFullScreenBackdrop();
  drawStageTopBar();

  let topMargin = max(height * 0.17, 104);
  let bottomMargin = max(height * 0.08, 52);
  let usableH = max(height - topMargin - bottomMargin, 300);
  let stepY = usableH / (stages.length - 1);
  let waveAmplitude = min(width * 0.16, 120);
  let nodeSize = constrain(min(width * 0.12, height * 0.08), 52, 72);

  for (let i = 0; i < stages.length; i++) {
    let dir = i % 2 === 0 ? -1 : 1;
    let bobY = sin(frameCount * 0.035 + i * 0.85) * 4;
    stageNodes[i].x = width / 2 + dir * waveAmplitude;
    stageNodes[i].y = topMargin + i * stepY + bobY;
    stageNodes[i].w = nodeSize * 1.25;
    stageNodes[i].h = nodeSize;
  }

  drawStageConnectors();

  for (let i = 0; i < stages.length; i++) {
    drawSingleStageCard(i, stageNodes[i], nodeSize);
  }
}

function drawStageTopBar() {
  push();
  let pillW = min(width * 0.56, 360);
  let pillH = 42;
  let pillX = width / 2;
  let pillY = 38;
  drawingContext.shadowBlur = 10;
  drawingContext.shadowColor = 'rgba(218, 134, 146, 0.25)';
  stroke(218, 134, 146);
  strokeWeight(2);
  fill(255, 251, 247, 245);
  rect(pillX, pillY, pillW, pillH, 21);
  drawingContext.shadowBlur = 0;
  noStroke();
  fill(186, 76, 98);
  textSize(15.5);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text('生理期解憂五關卡・從知識補給站出發', pillX, pillY + 1);
  pop();

  backBtn.w = 114;
  backBtn.h = 36;
  backBtn.x = 16 + backBtn.w / 2;
  backBtn.y = 38;
  let isHoverBack = !showStarDepletedModal && selectedStageIndex === null && isPointInsideButton(mouseX, mouseY, backBtn);
  push();
  translate(backBtn.x, backBtn.y);
  stroke(212, 112, 128);
  strokeWeight(2);
  fill(isHoverBack ? color(255, 168, 178) : color(255, 246, 242));
  rect(0, 0, backBtn.w, backBtn.h, 18);
  noStroke();
  fill(124, 48, 62);
  textSize(13);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text('← 返回主選單', 0, 1);
  pop();
}

function drawStageConnectors() {
  push();
  for (let i = 0; i < stageNodes.length - 1; i++) {
    let a = stageNodes[i];
    let b = stageNodes[i + 1];
    let isPathUnlocked = i < unlockedStageIndex;
    stroke(isPathUnlocked ? color(224, 118, 136, 210) : color(218, 178, 184, 140));
    strokeWeight(3.2);
    drawingContext.setLineDash([7, 7]);
    line(a.x, a.y + a.h * 0.25, b.x, b.y - b.h * 0.25);
  }
  drawingContext.setLineDash([]);
  pop();
}

function drawStageLeftIcon(stage, index, size, isUnlocked, isCompleted) {
  let strokeCol = isUnlocked ? color(112, 34, 52) : color(148, 134, 138);

  if (stage.iconType === 'brain') {
    let brainFill = isUnlocked ? color(248, 172, 188) : color(224, 210, 214);
    let shadeCol = isUnlocked ? color(228, 144, 164) : color(202, 188, 192);

    stroke(strokeCol);
    strokeWeight(1.5);
    line(-size * 0.11, size * 0.22, -size * 0.11, size * 0.36);
    line(-size * 0.11, size * 0.36, -size * 0.17, size * 0.36);
    line(size * 0.11, size * 0.22, size * 0.11, size * 0.36);
    line(size * 0.11, size * 0.36, size * 0.17, size * 0.36);

    noFill();
    stroke(strokeCol);
    strokeWeight(1.5);
    curve(size * 0.24, -size * 0.15, size * 0.35, 0, size * 0.34, size * 0.1, size * 0.25, size * 0.08);
    fill(strokeCol);
    noStroke();
    ellipse(size * 0.25, size * 0.08, 5, 3.5);

    stroke(strokeCol);
    strokeWeight(1.8);
    fill(brainFill);
    beginShape();
    vertex(0, -size * 0.24);
    bezierVertex(-size * 0.16, -size * 0.32, -size * 0.34, -size * 0.22, -size * 0.32, -size * 0.06);
    bezierVertex(-size * 0.38, 0, -size * 0.35, size * 0.16, -size * 0.22, size * 0.22);
    bezierVertex(-size * 0.12, size * 0.27, -size * 0.03, size * 0.24, 0, size * 0.21);
    bezierVertex(size * 0.03, size * 0.24, size * 0.12, size * 0.27, size * 0.22, size * 0.22);
    bezierVertex(size * 0.35, size * 0.16, size * 0.38, 0, size * 0.32, -size * 0.06);
    bezierVertex(size * 0.34, -size * 0.22, size * 0.16, -size * 0.32, 0, -size * 0.24);
    endShape(CLOSE);

    noFill();
    stroke(shadeCol);
    strokeWeight(1.3);
    line(0, -size * 0.22, 0, size * 0.2);
    arc(-size * 0.16, -size * 0.14, size * 0.12, size * 0.1, PI, TWO_PI);
    arc(size * 0.16, -size * 0.14, size * 0.12, size * 0.1, PI, TWO_PI);
    arc(-size * 0.22, size * 0.1, size * 0.12, size * 0.1, 0, PI);
    arc(size * 0.22, size * 0.1, size * 0.12, size * 0.1, 0, PI);

    stroke(strokeCol);
    strokeWeight(1.6);
    fill(255, 252, 254, 210);
    circle(-size * 0.11, size * 0.03, size * 0.21);
    circle(size * 0.11, size * 0.03, size * 0.21);
    line(-size * 0.005, size * 0.03, size * 0.005, size * 0.03);

    line(-size * 0.18, -size * 0.08, -size * 0.05, -size * 0.04);
    line(size * 0.05, -size * 0.04, size * 0.18, -size * 0.08);
    noStroke();
    fill(244, 118, 146, 135);
    circle(-size * 0.15, size * 0.07, size * 0.08);
    circle(size * 0.15, size * 0.07, size * 0.08);

    fill(strokeCol);
    circle(-size * 0.1, size * 0.04, size * 0.055);
    noFill();
    stroke(strokeCol);
    strokeWeight(1.5);
    arc(size * 0.11, size * 0.03, size * 0.09, size * 0.07, 0.15 * PI, 0.85 * PI);
    fill(255, 255, 255);
    stroke(strokeCol);
    strokeWeight(1.3);
    arc(0, size * 0.09, size * 0.08, size * 0.09, 0, PI);

    push();
    translate(-size * 0.34, -size * 0.27);
    rotate(-0.35);
    stroke(strokeCol);
    strokeWeight(1.3);
    fill(isUnlocked ? color(255, 238, 168) : color(236, 232, 234));
    circle(0, -size * 0.07, size * 0.18);
    fill(isUnlocked ? color(248, 174, 52) : color(190, 182, 184));
    rect(0, size * 0.03, size * 0.09, size * 0.06, 2);
    pop();

    noStroke();
    fill(isUnlocked ? color(252, 206, 48) : color(205, 198, 200));
    drawFourPointSparkle(-size * 0.42, size * 0.06, size * 0.06);
    drawFourPointSparkle(size * 0.41, size * 0.22, size * 0.055);
    return;
  }

  if (stage.iconType === 'calendar') {
    let calW = size * 0.72;
    let calH = size * 0.68;
    let headerH = calH * 0.3;
    stroke(strokeCol);
    strokeWeight(2);
    fill(isUnlocked ? color(255, 252, 248) : color(238, 232, 234));
    rect(0, size * 0.04, calW, calH, 7);

    noStroke();
    fill(isUnlocked ? color(236, 98, 124) : color(186, 174, 178));
    rect(0, size * 0.04 - calH / 2 + headerH / 2, calW - 2, headerH, 6);

    stroke(strokeCol);
    strokeWeight(2);
    fill(isUnlocked ? color(255, 214, 120) : color(205, 196, 198));
    rect(-calW * 0.24, size * 0.04 - calH / 2 - 2, 5, 10, 2.5);
    rect(calW * 0.24, size * 0.04 - calH / 2 - 2, 5, 10, 2.5);

    noStroke();
    fill(isUnlocked ? color(176, 74, 96) : color(160, 148, 152));
    for (let r = 0; r < 2; r++) {
      for (let c = -1; c <= 1; c++) {
        circle(c * calW * 0.24, size * 0.06 + r * calH * 0.2, 3.5);
      }
    }
    return;
  }

  if (stage.iconType === 'pad') {
    push();
    rotate(-0.42);
    let padW = size * 0.78;
    let padH = size * 0.34;

    noStroke();
    fill(0, 0, 0, 28);
    ellipse(0, padH * 0.45, padW * 0.92, padH * 0.55);

    stroke(isUnlocked ? color(214, 134, 154) : color(178, 166, 170));
    strokeWeight(1.5);
    fill(isUnlocked ? color(255, 224, 232) : color(238, 230, 232));
    rect(0, 0, padW, padH, padH * 0.5);
    rect(-padW * 0.1, -padH * 0.5 - 3, padW * 0.22, 8, 3);
    rect(padW * 0.14, padH * 0.5 + 3, padW * 0.22, 8, 3);

    noStroke();
    fill(isUnlocked ? color(255, 252, 253) : color(248, 244, 245));
    rect(-padW * 0.04, 0, padW * 0.74, padH * 0.66, padH * 0.33);
    fill(isUnlocked ? color(184, 226, 246) : color(206, 212, 216));
    ellipse(padW * 0.02, 0, padW * 0.22, padH * 0.42);
    pop();

    noFill();
    stroke(isUnlocked ? color(192, 92, 114) : color(170, 156, 160));
    strokeWeight(2.2);
    arc(size * 0.04, size * 0.02, size * 0.78, size * 0.68, 0.08 * PI, 0.56 * PI);
    fill(255, 255, 255);
    stroke(isUnlocked ? color(192, 92, 114) : color(170, 156, 160));
    strokeWeight(1.5);
    let tipX = size * 0.04 + cos(0.56 * PI) * (size * 0.39);
    let tipY = size * 0.02 + sin(0.56 * PI) * (size * 0.34);
    triangle(tipX - 6, tipY - 2, tipX + 4, tipY + 5, tipX + 5, tipY - 5);
    return;
  }

  if (stage.iconType === 'heart') {
    let s = size * 0.38;
    stroke(strokeCol);
    strokeWeight(2);
    fill(isUnlocked ? color(244, 104, 134) : color(214, 198, 202));
    beginShape();
    vertex(0, s * 0.95);
    bezierVertex(-s * 1.5, -s * 0.2, -s * 0.85, -s * 1.25, 0, -s * 0.35);
    bezierVertex(s * 0.85, -s * 1.25, s * 1.5, -s * 0.2, 0, s * 0.95);
    endShape(CLOSE);

    noStroke();
    fill(255, 255, 255, 135);
    ellipse(-s * 0.42, -s * 0.45, s * 0.28, s * 0.16);
    return;
  }

  if (stage.iconType === 'qa') {
    let bw = size * 0.84;
    let bh = size * 0.62;
    stroke(strokeCol);
    strokeWeight(2);
    fill(isUnlocked ? color(255, 232, 238) : color(236, 230, 232));
    rect(0, 0, bw, bh, 11);

    noStroke();
    fill(isUnlocked ? color(238, 128, 152) : color(194, 184, 188));
    rect(0, -bh * 0.26, bw - 4, bh * 0.34, 9);

    fill(isUnlocked ? color(108, 36, 50) : color(135, 125, 128));
    textSize(max(13, size * 0.27));
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text('QA', 0, 2);
  }
}

function drawSingleStageCard(index, node, size) {
  let stage = stages[index];
  let isUnlocked = index <= unlockedStageIndex;
  let isCompleted = completedStages[index];
  let isHover = !showStarDepletedModal && selectedStageIndex === null && isUnlocked && isPointInsideButton(mouseX, mouseY, node);
  let s = isHover ? 1.05 : 1.0;

  push();
  translate(node.x, node.y);
  scale(s);
  textAlign(CENTER, CENTER);

  let cardW = min(width * 0.44, 255);
  let cardH = max(size + 14, 68);
  drawingContext.shadowBlur = isHover ? 18 : 12;
  drawingContext.shadowColor = 'rgba(218, 134, 146, 0.28)';
  stroke(isUnlocked ? color(216, 122, 138) : color(222, 188, 192));
  strokeWeight(2.2);
  fill(isUnlocked ? color(255, 251, 247, 245) : color(250, 242, 238, 200));
  rect(0, 0, cardW, cardH, 22);
  drawingContext.shadowBlur = 0;

  noStroke();
  fill(255, 198, 206, 140);
  circle(-cardW * 0.42, -cardH * 0.28, 10);
  fill(255, 226, 175, 150);
  circle(cardW * 0.42, cardH * 0.28, 12);

  let boxOffsetX = -cardW * 0.29;
  push();
  translate(boxOffsetX, 0);
  drawStageLeftIcon(stage, index, size, isUnlocked, isCompleted);
  pop();

  let textCenterX = cardW * 0.13;
  noStroke();
  fill(isUnlocked ? color(152, 58, 76) : color(155, 135, 140));
  textSize(14);
  textStyle(BOLD);
  text(stage.shortLabel, textCenterX, -9);
  fill(isUnlocked ? color(186, 96, 112) : color(175, 158, 162));
  textSize(11.5);
  textStyle(NORMAL);
  let statusText = isCompleted ? '已完成・可再次複習' : (isUnlocked ? '點擊進入關卡' : '完成前一關解鎖');
  text(statusText, textCenterX, 11);

  pop();
}

function fitTextInBox(rawText, maxBoxW, maxBoxH, preferredSize, minSize) {
  const singleBlockText = String(rawText).replace(/\s*\n+\s*/g, ' ').trim();
  let currentSize = preferredSize;
  let formattedText = singleBlockText;

  while (currentSize > minSize) {
    textSize(currentSize);
    let lines = [];
    let line = '';
    for (let ch of singleBlockText) {
      if (textWidth(line + ch) > max(20, maxBoxW - 12) && line.length > 0) {
        lines.push(line);
        line = ch;
      } else {
        line += ch;
      }
    }
    if (line.length > 0) {
      lines.push(line);
    }
    let estimatedH = lines.length * currentSize * 1.42;
    if (estimatedH <= maxBoxH) {
      formattedText = lines.join('\n');
      break;
    }
    currentSize -= 0.5;
  }

  textSize(currentSize);
  let finalLines = [];
  let line = '';
  for (let ch of singleBlockText) {
    if (textWidth(line + ch) > max(20, maxBoxW - 12) && line.length > 0) {
      finalLines.push(line);
      line = ch;
    } else {
      line += ch;
    }
  }
  if (line.length > 0) {
    finalLines.push(line);
  }
  formattedText = finalLines.join('\n');

  return { fontSize: currentSize, text: formattedText };
}

function drawStageDetailModal(index) {
  let stage = stages[index];
  let isKnowledgeStage = index === 0;

  push();
  textAlign(CENTER, CENTER);
  noStroke();
  fill(120, 78, 84, 125);
  rect(width / 2, height / 2, width, height);

  let modalW = min(width * 0.92, 620);
  let modalH = min(height * 0.84, 490);
  let modalX = width / 2;
  let modalY = height / 2;

  stroke(214, 126, 138);
  strokeWeight(3);
  fill(255, 251, 247);
  rect(modalX, modalY, modalW, modalH, 28);

  noStroke();
  fill(196, 82, 104);
  textSize(20);
  textStyle(BOLD);
  text(stage.title, modalX, modalY - modalH / 2 + 34);

  let actionBtnY = modalY + modalH / 2 - 64;
  let navRowY = actionBtnY - 68;
  let closeBtnY = modalY + modalH / 2 - 20;

  if (isKnowledgeStage) {
    let pageData = knowledgePages[knowledgePageIndex];

    fill(176, 84, 102);
    textSize(14);
    textStyle(BOLD);
    text(
      '第 ' + (knowledgePageIndex + 1) + ' 頁：' + pageData.heading +
      '  (' + (knowledgePageIndex + 1) + ' / ' + knowledgePages.length + ')',
      modalX,
      modalY - modalH / 2 + 64
    );

    let contentTopY = modalY - modalH / 2 + 84;
    let contentBottomY = navRowY - 28;
    let contentBoxW = modalW - 64;
    let contentBoxH = max(110, contentBottomY - contentTopY);
    let contentCenterY = (contentTopY + contentBottomY) / 2;

    stroke(238, 198, 204);
    strokeWeight(1.5);
    fill(255, 247, 243);
    rect(modalX, contentCenterY, contentBoxW, contentBoxH, 16);

    let fitted = fitTextInBox(pageData.body, contentBoxW - 24, contentBoxH - 20, 14.5, 11.5);
    noStroke();
    fill(112, 68, 76);
    textSize(fitted.fontSize);
    textLeading(fitted.fontSize * 1.48);
    textStyle(NORMAL);
    textAlign(CENTER, CENTER);
    text(fitted.text, modalX, contentCenterY);

    let navW = 104;
    let navH = 36;
    prevPageBtn.w = navW;
    prevPageBtn.h = navH;
    prevPageBtn.x = modalX - modalW * 0.26;
    prevPageBtn.y = navRowY;

    nextPageBtn.w = navW;
    nextPageBtn.h = navH;
    nextPageBtn.x = modalX + modalW * 0.26;
    nextPageBtn.y = navRowY;

    let canPrev = knowledgePageIndex > 0;
    let canNext = knowledgePageIndex < knowledgePages.length - 1;
    let isHoverPrev = canPrev && isPointInsideButton(mouseX, mouseY, prevPageBtn);
    let isHoverNext = canNext && isPointInsideButton(mouseX, mouseY, nextPageBtn);

    push();
    translate(prevPageBtn.x, prevPageBtn.y);
    stroke(canPrev ? color(214, 126, 138) : color(220, 196, 200));
    strokeWeight(2);
    fill(
      !canPrev
        ? color(248, 240, 238)
        : (isHoverPrev ? color(255, 226, 214) : color(255, 248, 243))
    );
    rect(0, 0, prevPageBtn.w, prevPageBtn.h, 18);
    noStroke();
    fill(canPrev ? color(152, 66, 82) : color(185, 165, 168));
    textSize(13.5);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text('← 上一頁', 0, 1);
    pop();

    push();
    translate(nextPageBtn.x, nextPageBtn.y);
    stroke(canNext ? color(214, 126, 138) : color(220, 196, 200));
    strokeWeight(2);
    fill(
      !canNext
        ? color(248, 240, 238)
        : (isHoverNext ? color(255, 226, 214) : color(255, 248, 243))
    );
    rect(0, 0, nextPageBtn.w, nextPageBtn.h, 18);
    noStroke();
    fill(canNext ? color(152, 66, 82) : color(185, 165, 168));
    textSize(13.5);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text('下一頁 →', 0, 1);
    pop();

    for (let p = 0; p < knowledgePages.length; p++) {
      let dotSpacing = 16;
      let dotX = modalX + (p - (knowledgePages.length - 1) / 2) * dotSpacing;
      noStroke();
      fill(p === knowledgePageIndex ? color(224, 96, 122) : color(232, 196, 202));
      circle(dotX, navRowY, p === knowledgePageIndex ? 9 : 6.5);
    }
  } else {
    let contentTopY = modalY - modalH / 2 + 64;
    let contentBottomY = actionBtnY - 34;
    let contentBoxW = modalW - 64;
    let contentBoxH = max(110, contentBottomY - contentTopY);
    let contentCenterY = (contentTopY + contentBottomY) / 2;

    stroke(238, 198, 204);
    strokeWeight(1.5);
    fill(255, 247, 243);
    rect(modalX, contentCenterY, contentBoxW, contentBoxH, 16);

    let fitted = fitTextInBox(stage.desc, contentBoxW - 24, contentBoxH - 20, 15, 12);
    noStroke();
    fill(118, 74, 82);
    textSize(fitted.fontSize);
    textLeading(fitted.fontSize * 1.48);
    textStyle(NORMAL);
    textAlign(CENTER, CENTER);
    text(fitted.text, modalX, contentCenterY);
  }

  modalActionBtn.w = min(modalW * 0.64, 280);
  modalActionBtn.h = 42;
  modalActionBtn.x = modalX;
  modalActionBtn.y = actionBtnY;

  let isHoverAction = isPointInsideButton(mouseX, mouseY, modalActionBtn);
  push();
  translate(modalActionBtn.x, modalActionBtn.y);
  stroke(212, 112, 128);
  strokeWeight(2);
  fill(isHoverAction ? color(255, 168, 178) : color(248, 148, 160));
  rect(0, 0, modalActionBtn.w, modalActionBtn.h, 21);
  noStroke();
  fill(118, 42, 56);
  textSize(14);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text(stage.actionLabel, 0, 1);
  pop();

  modalCloseBtn.w = 120;
  modalCloseBtn.h = 26;
  modalCloseBtn.x = modalX;
  modalCloseBtn.y = closeBtnY;
  noStroke();
  fill(158, 106, 116);
  textSize(12);
  textStyle(NORMAL);
  textAlign(CENTER, CENTER);
  text('稍後再看（關閉）', modalCloseBtn.x, modalCloseBtn.y);

  pop();
}

function drawGuideModal() {
  push();
  textAlign(CENTER, CENTER);
  noStroke();
  fill(120, 78, 84, 110);
  rect(width / 2, height / 2, width, height);

  let modalW = min(width * 0.84, 480);
  let modalH = min(height * 0.62, 320);

  stroke(214, 126, 138);
  strokeWeight(3);
  fill(255, 250, 246);
  rect(width / 2, height / 2, modalW, modalH, 28);

  noStroke();
  fill(196, 82, 104);
  textSize(22);
  textStyle(BOLD);
  text('遊戲說明', width / 2, height / 2 - modalH / 2 + 40);

  let fitted = fitTextInBox(
    '歡迎來到《生理期解憂室》！手機直向遊玩、平板橫向全螢幕遊玩，關卡下方平台會顯示左右鍵與上鍵。第一關為「知識補給站」（共 6 頁），看完後依序挑戰第二關是非題、第三關二選一大星星與選擇題、第四關自動前進二段跳閃避障礙物；第五關「男女測驗題」採獨立分數計算，結束後進入全螢幕結算畫面，點一下卡片可放大看並下載雙卡片！點擊畫面任意處即可關閉此視窗。',
    modalW - 48,
    modalH - 100,
    15.5,
    12
  );
  fill(122, 78, 86);
  textSize(fitted.fontSize);
  textLeading(fitted.fontSize * 1.48);
  textStyle(NORMAL);
  textAlign(CENTER, CENTER);
  text(fitted.text, width / 2, height / 2 + 12);
  pop();
}

function isPointInsideButton(px, py, btn) {
  if (!btn || btn.w <= 0 || btn.h <= 0) return false;
  if (typeof px !== 'number' || typeof py !== 'number' || Number.isNaN(px) || Number.isNaN(py)) {
    return false;
  }
  let pad = isTouchOrMobileOrTablet ? 6 : 0;
  return (
    abs(px - btn.x) <= btn.w / 2 + pad &&
    abs(py - btn.y) <= btn.h / 2 + pad
  );
}

function isMouseInsideButton(btn) {
  return isPointInsideButton(mouseX, mouseY, btn);
}

function updateCursorStyle() {
  if (
    showGuideModal ||
    isPointInsideButton(mouseX, mouseY, startBtn) ||
    isPointInsideButton(mouseX, mouseY, guideBtn)
  ) {
    cursor(HAND);
  } else {
    cursor(ARROW);
  }
}

function updateStageCursorStyle() {
  if (showStarDepletedModal) {
    if (isPointInsideButton(mouseX, mouseY, starDepletedReturnBtn)) {
      cursor(HAND);
    } else {
      cursor(ARROW);
    }
    return;
  }

  if (selectedStageIndex !== null) {
    let overPrev = selectedStageIndex === 0 && knowledgePageIndex > 0 && isPointInsideButton(mouseX, mouseY, prevPageBtn);
    let overNext = selectedStageIndex === 0 && knowledgePageIndex < knowledgePages.length - 1 && isPointInsideButton(mouseX, mouseY, nextPageBtn);
    if (
      overPrev ||
      overNext ||
      isPointInsideButton(mouseX, mouseY, modalActionBtn) ||
      isPointInsideButton(mouseX, mouseY, modalCloseBtn)
    ) {
      cursor(HAND);
    } else {
      cursor(ARROW);
    }
    return;
  }

  if (isPointInsideButton(mouseX, mouseY, backBtn)) {
    cursor(HAND);
    return;
  }

  for (let i = 0; i < stageNodes.length; i++) {
    if (i <= unlockedStageIndex && isPointInsideButton(mouseX, mouseY, stageNodes[i])) {
      cursor(HAND);
      return;
    }
  }

  cursor(ARROW);
}

function updateStage2CursorStyle() {
  if (activeQuestion !== null) {
    if (isPointInsideButton(mouseX, mouseY, trueAnswerBtn) || isPointInsideButton(mouseX, mouseY, falseAnswerBtn)) {
      cursor(HAND);
    } else {
      cursor(ARROW);
    }
    return;
  }

  cursor(ARROW);
}

function updateStage3CursorStyle() {
  if (activeChoiceQuestion !== null) {
    for (let i = 0; i < choiceOptionBtns.length; i++) {
      if (isPointInsideButton(mouseX, mouseY, choiceOptionBtns[i])) {
        cursor(HAND);
        return;
      }
    }
    cursor(ARROW);
    return;
  }

  cursor(ARROW);
}

function updateStage4CursorStyle() {
  if (activeStage4Question !== null) {
    if (activeStage4Question.kind === 'mcq') {
      for (let i = 0; i < choiceOptionBtns.length; i++) {
        if (isPointInsideButton(mouseX, mouseY, choiceOptionBtns[i])) {
          cursor(HAND);
          return;
        }
      }
    } else if (activeStage4Question.kind === 'tf') {
      if (isPointInsideButton(mouseX, mouseY, stage4CircleBtn) || isPointInsideButton(mouseX, mouseY, stage4CrossBtn)) {
        cursor(HAND);
        return;
      }
    }
  }
  cursor(ARROW);
}

function updateStage5CursorStyle() {
  updateStage5FeedbackTransition();

  if (stage5CompletedSummary) {
    if (enlargedSummaryCardKey) {
      cursor(HAND);
      return;
    }
    let overFirstCard =
      (stage5SummaryPhase === 'first_card' || stage5SummaryPhase === 'second_card') &&
      isPointInsideButton(mouseX, mouseY, stage5FirstCardHitBox);
    let overSecondCard =
      stage5SummaryPhase === 'second_card' &&
      isPointInsideButton(mouseX, mouseY, stage5SecondCardHitBox);

    if (
      overFirstCard ||
      overSecondCard ||
      isPointInsideButton(mouseX, mouseY, stage5SummaryMapBtn) ||
      isPointInsideButton(mouseX, mouseY, stage5SummaryRetryBtn) ||
      isPointInsideButton(mouseX, mouseY, stage5DownloadFirstCardBtn) ||
      isPointInsideButton(mouseX, mouseY, stage5DownloadSecondCardBtn)
    ) {
      cursor(HAND);
    } else {
      cursor(ARROW);
    }
    return;
  }

  if (isPointInsideButton(mouseX, mouseY, stage5BackToMapBtn)) {
    cursor(HAND);
    return;
  }

  if (stage5Gender === null) {
    if (isPointInsideButton(mouseX, mouseY, stage5MaleBtn) || isPointInsideButton(mouseX, mouseY, stage5FemaleBtn)) {
      cursor(HAND);
      return;
    }
    cursor(ARROW);
    return;
  }

  if (stage5FeedbackTimer <= 0 && stage5ActiveQuestion) {
    for (let i = 0; i < stage5ActiveQuestion.options.length; i++) {
      if (isPointInsideButton(mouseX, mouseY, stage5RadioOptionBtns[i])) {
        cursor(HAND);
        return;
      }
    }
  }

  cursor(ARROW);
}

function keyPressed() {
  ensureAudioContext();
}

// 統一單次點擊／觸控處理函式：任何按鈕點一下即可立即進入對應畫面或執行動作
function handleSingleTapAt(px, py) {
  ensureAudioContext();

  if (isGameStarted && isPlayingStage2) {
    if (activeQuestion !== null) {
      if (isPointInsideButton(px, py, trueAnswerBtn)) {
        submitTrueFalseAnswer(true);
        return true;
      }
      if (isPointInsideButton(px, py, falseAnswerBtn)) {
        submitTrueFalseAnswer(false);
        return true;
      }
      return false;
    }
    return handlePlatformControlPressAt(px, py);
  }

  if (isGameStarted && isPlayingStage3) {
    if (activeChoiceQuestion !== null) {
      for (let i = 0; i < choiceOptionBtns.length; i++) {
        if (isPointInsideButton(px, py, choiceOptionBtns[i])) {
          submitStage3ChoiceAnswer(i);
          return true;
        }
      }
      return false;
    }
    return handlePlatformControlPressAt(px, py);
  }

  if (isGameStarted && isPlayingStage4) {
    if (activeStage4Question !== null) {
      if (activeStage4Question.kind === 'mcq') {
        for (let i = 0; i < choiceOptionBtns.length; i++) {
          if (isPointInsideButton(px, py, choiceOptionBtns[i])) {
            submitStage4ChoiceAnswer(i);
            return true;
          }
        }
      } else if (activeStage4Question.kind === 'tf') {
        if (isPointInsideButton(px, py, stage4CircleBtn)) {
          submitStage4CircleCrossAnswer(true);
          return true;
        }
        if (isPointInsideButton(px, py, stage4CrossBtn)) {
          submitStage4CircleCrossAnswer(false);
          return true;
        }
      }
      return false;
    }
    return handlePlatformControlPressAt(px, py);
  }

  if (isGameStarted && isPlayingStage5) {
    if (stage5CompletedSummary) {
      if (enlargedSummaryCardKey) {
        enlargedSummaryCardKey = null;
        return true;
      }
      if (isPointInsideButton(px, py, stage5DownloadFirstCardBtn)) {
        const starSpec = getStarRewardCardSpec(starScore);
        downloadRewardCardPng(
          starSpec,
          '星星卡片・' + starSpec.label,
          starSpec.rangeText,
          '星星卡片_' + starSpec.label
        );
        return true;
      }
      if (stage5SummaryPhase === 'second_card' && isPointInsideButton(px, py, stage5DownloadSecondCardBtn)) {
        const quizSpec = getStage5ScoreCardSpec(stage5Gender, stage5Score, stage5CorrectCount);
        downloadRewardCardPng(
          quizSpec,
          '第五關卡片・' + quizSpec.label,
          quizSpec.rangeText,
          '第五關卡片_' + quizSpec.label
        );
        return true;
      }
      if (
        (stage5SummaryPhase === 'first_card' || stage5SummaryPhase === 'second_card') &&
        isPointInsideButton(px, py, stage5FirstCardHitBox)
      ) {
        enlargedSummaryCardKey = 'first';
        return true;
      }
      if (
        stage5SummaryPhase === 'second_card' &&
        isPointInsideButton(px, py, stage5SecondCardHitBox)
      ) {
        enlargedSummaryCardKey = 'second';
        return true;
      }
      if (isPointInsideButton(px, py, stage5SummaryMapBtn)) {
        isPlayingStage5 = false;
        stage5ActiveQuestion = null;
        return true;
      }
      if (isPointInsideButton(px, py, stage5SummaryRetryBtn)) {
        initStage5Game();
        return true;
      }
      return false;
    }

    if (isPointInsideButton(px, py, stage5BackToMapBtn)) {
      isPlayingStage5 = false;
      stage5ActiveQuestion = null;
      return true;
    }

    if (stage5Gender === null) {
      if (isPointInsideButton(px, py, stage5MaleBtn)) {
        startStage5QuizForGender('male');
        return true;
      }
      if (isPointInsideButton(px, py, stage5FemaleBtn)) {
        startStage5QuizForGender('female');
        return true;
      }
      return false;
    }

    if (stage5FeedbackTimer <= 0 && stage5ActiveQuestion) {
      for (let i = 0; i < stage5ActiveQuestion.options.length; i++) {
        if (isPointInsideButton(px, py, stage5RadioOptionBtns[i])) {
          handleStage5RadioClick(i);
          return true;
        }
      }
    }
    return false;
  }

  if (isGameStarted) {
    if (showStarDepletedModal) {
      if (isPointInsideButton(px, py, starDepletedReturnBtn)) {
        showStarDepletedModal = false;
        return true;
      }
      return false;
    }

    if (selectedStageIndex !== null) {
      if (selectedStageIndex === 0) {
        if (knowledgePageIndex > 0 && isPointInsideButton(px, py, prevPageBtn)) {
          knowledgePageIndex--;
          return true;
        }
        if (knowledgePageIndex < knowledgePages.length - 1 && isPointInsideButton(px, py, nextPageBtn)) {
          knowledgePageIndex++;
          return true;
        }
      }

      if (isPointInsideButton(px, py, modalActionBtn)) {
        completedStages[selectedStageIndex] = true;
        if (selectedStageIndex < stages.length - 1) {
          let nextIndex = selectedStageIndex + 1;
          unlockedStageIndex = max(unlockedStageIndex, nextIndex);
          if (nextIndex === 1) {
            selectedStageIndex = null;
            isPlayingStage2 = true;
            isPlayingStage3 = false;
            isPlayingStage4 = false;
            isPlayingStage5 = false;
            initStage2Game();
          } else if (nextIndex === 2) {
            selectedStageIndex = null;
            isPlayingStage2 = false;
            isPlayingStage3 = true;
            isPlayingStage4 = false;
            isPlayingStage5 = false;
            initStage3Game();
          } else if (nextIndex === 3) {
            selectedStageIndex = null;
            isPlayingStage2 = false;
            isPlayingStage3 = false;
            isPlayingStage4 = true;
            isPlayingStage5 = false;
            initStage4Game();
          } else if (nextIndex === 4) {
            selectedStageIndex = null;
            initStage5Game();
          } else {
            selectedStageIndex = nextIndex;
          }
        } else {
          selectedStageIndex = null;
        }
        return true;
      }

      if (isPointInsideButton(px, py, modalCloseBtn)) {
        selectedStageIndex = null;
        return true;
      }
      return false;
    }

    if (isPointInsideButton(px, py, backBtn)) {
      isGameStarted = false;
      return true;
    }

    for (let i = 0; i < stageNodes.length; i++) {
      if (i <= unlockedStageIndex && isPointInsideButton(px, py, stageNodes[i])) {
        if (i === 1) {
          isPlayingStage2 = true;
          isPlayingStage3 = false;
          isPlayingStage4 = false;
          isPlayingStage5 = false;
          initStage2Game();
          return true;
        }
        if (i === 2) {
          isPlayingStage2 = false;
          isPlayingStage3 = true;
          isPlayingStage4 = false;
          isPlayingStage5 = false;
          initStage3Game();
          return true;
        }
        if (i === 3) {
          isPlayingStage2 = false;
          isPlayingStage3 = false;
          isPlayingStage4 = true;
          isPlayingStage5 = false;
          initStage4Game();
          return true;
        }
        if (i === 4) {
          initStage5Game();
          return true;
        }
        selectedStageIndex = i;
        if (i === 0) {
          knowledgePageIndex = 0;
        }
        return true;
      }
    }
    return false;
  }

  if (showGuideModal) {
    showGuideModal = false;
    return true;
  }

  if (isPointInsideButton(px, py, startBtn)) {
    requestLandscapeFullscreenIfTablet();
    isGameStarted = true;
    isPlayingStage2 = false;
    isPlayingStage3 = false;
    isPlayingStage4 = false;
    isPlayingStage5 = false;
    selectedStageIndex = null;
    showStarDepletedModal = false;
    return true;
  }

  if (isPointInsideButton(px, py, guideBtn)) {
    showGuideModal = true;
    return true;
  }

  return false;
}

function mousePressed() {
  if (frameCount - lastTouchPressFrame <= 2) {
    return;
  }
  handleSingleTapAt(mouseX, mouseY);
}

function mouseReleased() {
  releasePlatformTouchControls();
}

function touchStarted() {
  lastTouchPressFrame = frameCount;
  ensureAudioContext();

  if (touches && touches.length > 0) {
    let anyHit = false;
    for (let t of touches) {
      if (handleSingleTapAt(t.x, t.y)) {
        anyHit = true;
      }
    }
    if (anyHit) {
      return false;
    }
  } else if (handleSingleTapAt(mouseX, mouseY)) {
    return false;
  }
}

function touchEnded() {
  let stillLeft = false;
  let stillRight = false;
  if (touches && touches.length > 0) {
    for (let t of touches) {
      if (platformLeftBtn.w > 0 && abs(t.x - platformLeftBtn.x) <= platformLeftBtn.w / 2 && abs(t.y - platformLeftBtn.y) <= platformLeftBtn.h / 2) {
        stillLeft = true;
      }
      if (platformRightBtn.w > 0 && abs(t.x - platformRightBtn.x) <= platformRightBtn.w / 2 && abs(t.y - platformRightBtn.y) <= platformRightBtn.h / 2) {
        stillRight = true;
      }
    }
  }
  touchLeftHeld = stillLeft;
  touchRightHeld = stillRight;
  touchJumpLatch = false;
}

function windowResized() {
  detectDeviceType();
  requestLandscapeFullscreenIfTablet();
  const { vw, vh } = getViewportSize();
  resizeCanvas(vw, vh);

  for (let d of cozyDecors) {
    d.x = constrain(d.x, 0, width);
    d.y = constrain(d.y, 0, height);
  }
  initPinkBgShapes();

  if (isPlayingStage2) {
    let groundTopY = getStage2GroundTopY();
    player.x = constrain(player.x, player.w / 2 + 10, width - player.w / 2 - 10);
    if (player.y + player.h / 2 >= groundTopY) {
      player.y = groundTopY - player.h / 2;
    }
  }

  if (isPlayingStage3) {
    let groundTopY = getStage3GroundTopY();
    stage3Player.x = constrain(stage3Player.x, stage3Player.w / 2 + 10, width - stage3Player.w / 2 - 10);
    if (stage3Player.y + stage3Player.h / 2 >= groundTopY) {
      stage3Player.y = groundTopY - stage3Player.h / 2;
    }
    stage3Npc.x = min(width - 80, width * 0.86);
    stage3Npc.y = groundTopY - stage3Npc.h / 2;
  }

  if (isPlayingStage4) {
    let groundTopY = getStage4GroundTopY();
    if (stage4Player.y + stage4Player.h / 2 >= groundTopY) {
      stage4Player.y = groundTopY - stage4Player.h / 2;
    }
  }

  if (isPlayingStage5 && stage5CompletedSummary) {
    initStage5SummaryDecors();
  }
}
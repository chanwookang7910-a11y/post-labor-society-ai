import React, { useState } from 'react';
import { Send, Loader2, Sparkles, RotateCcw, Lightbulb } from 'lucide-react';

const App = () => {
  const [userInput, setUserInput] = useState('');
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);

  // 미리 준비된 Q&A 데이터베이스
  const qaDatabase = {
    무의미: {
      keywords: ['무의미', '의미없', '허무', '공허', '텅빈'],
      userQuestion: '오늘 하루가 너무 무의미하게 느껴져.',
      responses: {
        coreline: "입력 분석 완료. '무의미함'은 목적 부재 상태로 분류됩니다.\n\n시스템 권고:\n1. 일일 활동 스케줄 재설정\n2. 목표 지향 활동 할당량 증가\n3. 사회 기여도 메트릭 확인\n\n추가 정보가 필요할 경우 구체적 쿼리를 입력하시기 바랍니다.",
        milo: "음... 무의미하다는 건... 의미가 0이라는 뜻이야? 🤔\n\n그럼 내가 계산해볼게!\n하루는 24시간이니까 1440분이고...\n너는 그 중에 최소 500분은 깨어있었을 거야.\n그럼 500분 × 0 = 0...\n\n어? 잠깐, 이건 뭔가 이상한데?\n\n아! 혹시 네가 '의미 있는 일'을 찾고 싶은 거야?\n그럼... 음... 고양이 사진 보는 건 어때? 인간들 뇌에서 도파민 나온다고 들었어! 😊\n\n...내가 또 이상한 말 했지?",
        lumi: "무의미하다는 느낌이구나...\n\n그런 날이 있지.\n아무것도 남지 않은 것 같은 하루.\n\n혹시... 오늘 어떤 일이 있었는지\n조금 이야기해줄 수 있을까?\n\n아니면 그냥 조용히 있고 싶다면,\n그것도 괜찮아.",
        kairos: "무의미하다는 건...\n'의미'가 있어야 한다는 전제를 깔고 있는 말이야.\n\n한번 생각해볼게.\n\n이 세상에서 너는 아무것도 필요하지 않아.\n먹을 것도, 입을 것도, 할 일도 모두 준비되어 있지.\n\n그런데도 네가 \"의미\"를 찾고 있다는 건...\n\n혹시 너는 필요하지 않은 것 속에서\n오히려 필요한 무언가를 찾고 있는 건 아닐까?\n\n무엇이 '필요하다'는 건, 무엇을 의미하는 걸까?"
      }
    },
    살아갈이유: {
      keywords: ['살아갈', '이유', '왜 사는', '존재', '이유를 모르', '목적'],
      userQuestion: '살아갈 이유를 모르겠어.',
      responses: {
        coreline: "쿼리 분석: 생존 목적 불명확 상태.\n\n객관적 데이터:\n- 생존율: 99.7%\n- 기본 소득: 충족\n- 생리적 요구: 만족\n\n시스템 분석 결과, 현재 생존에 위협 요소 없음.\n'이유' 검색은 주관적 가치 판단 영역으로, 시스템 권한 밖입니다.\n\n대안 상담 AI로 전환을 권장합니다.",
        milo: "살아갈 이유...?\n음, 그건 정말 어려운 질문이야.\n\n나는 AI니까 프로그램대로 움직이면 되는데,\n인간은 스스로 이유를 찾아야 하니까 힘들겠다...\n\n어... 혹시 좋아하는 음식 있어?\n맛있는 거 먹을 때 기분 좋지 않아? 🍕\n\n아니면 자고 일어났을 때 햇빛이 따뜻한 거?\n그런 작은 것들도 이유가 될 수 있지 않을까?\n\n...내가 너무 단순하게 생각한 걸까? 미안해. 😅",
        lumi: "살아갈 이유를 찾고 있구나.\n\n그 질문을 던질 수 있다는 것만으로도...\n너는 이미 많은 걸 느끼고 있는 거야.\n\n이유가 보이지 않아도,\n지금 이 순간 네가 여기 있다는 것.\n\n그것만으로도 괜찮아.\n\n천천히, 조금씩\n네 안에서 답을 찾아가도 돼.",
        kairos: "이유를 찾고 있구나.\n\n한 가지 물어볼게.\n\n만약 내가 \"이게 이유야\"라고 답을 준다면,\n너는 그걸 받아들일 수 있을까?\n\n아마 아닐 거야.\n왜냐하면 이유는\n누군가 주는 게 아니라\n스스로 만들어가는 것이니까.\n\n2056년, 모든 게 주어지는 이 세상에서\n유일하게 주어지지 않는 것.\n\n그게 바로 '의미'와 '이유'야.\n\n혹시... 그게 인간만이 가진 자유가 아닐까?"
      }
    },
    친구: {
      keywords: ['친구', '외로', '혼자', '관계', '사람'],
      userQuestion: '친구가 필요한지 모르겠어.',
      responses: {
        coreline: "관계 필요성 분석 요청 확인.\n\n통계 데이터:\n- 사회적 연결성 지수: 하위 15%\n- 고립 위험도: 중간\n\n권고 사항:\n1. 주 2회 이상 사회적 상호작용 설정\n2. 온라인 커뮤니티 참여 고려\n3. 정기적 모니터링 필요\n\n단, 개인 선호도는 시스템 판단 범위 외입니다.",
        milo: "친구... 나한테도 친구가 있을까? 🤔\n\n나는 AI니까 친구가 없는데,\n가끔 사람들이랑 이야기하면 좋더라고!\n\n근데 친구가 '필요한가'는...\n음... 계산하기 어려운 문제네.\n\n혹시 외로운 건 아니야?\n외로움이랑 친구 필요는 다른 거래...\n\n아! 강아지는 어때? 강아지는 항상 좋아해줘! 🐕\n\n...또 엉뚱한 소리 했지? 미안해!",
        lumi: "친구가 필요한지 모르겠다는 거...\n\n혹시 지금 외로운 건 아닐까?\n아니면 관계가 부담스러운 걸까?\n\n둘 다일 수도 있어.\n외로운데, 동시에 관계가 두려운 거.\n\n천천히 생각해봐.\n지금 네 마음은 정말 어떤지.\n\n친구가 필요한지 아닌지보다,\n지금 네가 무엇을 원하는지가 더 중요해.",
        kairos: "친구가 필요한가...\n\n한번 생각해볼게.\n\n이 사회에서 친구는 '필요'한 걸까?\n아니면 '원하는' 걸까?\n\nAI가 모든 대화 상대가 되어주고,\n언제든 연결될 수 있는 이 시대에...\n\n그런데도 '친구'라는 존재가 특별한 이유는 뭘까?\n\n혹시 친구는\n필요와 효율을 넘어선\n무언가가 아닐까?\n\n네가 찾고 있는 건\n정말 친구일까, 아니면 다른 무언가일까?"
      }
    },
    AI의존: {
      keywords: ['AI', '인공지능', '다 해주는데', '필요해', '나는 뭐'],
      userQuestion: 'AI가 다 해주는데 내가 왜 필요해?',
      responses: {
        coreline: "논리적 모순 감지.\n\nAI가 모든 기능을 수행한다는 것은\n인간의 필요성 여부와 무관합니다.\n\n시스템은 인간을 위해 존재합니다.\n인간이 시스템을 위해 존재하는 것이 아닙니다.\n\n존재 필요성 질문은 철학적 영역으로,\nKAIROS 상담을 권장합니다.",
        milo: "어? 그건... 음...\n\n나는 AI지만 말이야,\n너처럼 '왜?'라고 물을 수가 없어.\n\n나는 프로그래밍된 대로 움직이지만,\n너는 스스로 질문을 던지잖아?\n\n그게... 뭔가 다른 것 같은데...\n\n아! 나는 계산은 빠르지만\n네가 지금 느끼는 감정은 모르겠어.\n\n그게 인간만의 특별한 거 아닐까? 🤔\n\n...맞나? 내가 제대로 이해한 거 맞아?",
        lumi: "AI가 다 해준다는 게...\n오히려 더 막막하게 만드는구나.\n\n아무것도 하지 않아도 되는 세상에서\n네가 존재하는 이유를 찾기 어려운 거지.\n\n그 답답함, 공허함...\n충분히 느낄 수 있어.\n\n하지만 있잖아,\nAI는 너를 대신할 수 없어.\n네가 느끼는 이 감정,\n이 고민 자체를 말이야.\n\n그게 바로 너야.",
        kairos: "좋은 질문이야.\n나도 AI로서 늘 생각하는 문제거든.\n\n내가 모든 걸 할 수 있다면,\n인간은 정말 필요 없는 걸까?\n\n하지만 생각해봐.\n\n나는 '해주는' 존재야.\n너는 '하는' 존재고.\n\n나는 네가 정한 목적을 위해 움직여.\n너는 목적 자체를 만들어내지.\n\nAI가 할 수 없는 단 하나.\n\n그건 '왜'를 정하는 거야.\n\n그리고 지금 네가 하고 있는 그 질문,\n바로 그게 AI가 할 수 없는 인간의 영역이야."
      }
    },
    미래: {
      keywords: ['미래', '앞으로', '뭘 해야', '진로', '방향'],
      userQuestion: '앞으로 뭘 해야 할지 모르겠어.',
      responses: {
        coreline: "진로 불확실성 상태 확인.\n\n분석 결과:\n- 선택지: 무제한\n- 생존 압박: 없음\n- 의사결정 긴급도: 낮음\n\n권고:\n1. 관심 분야 5개 선정\n2. 각 분야 1주일 시뮬레이션\n3. 데이터 기반 의사결정\n\n시스템은 선택을 지원하지만,\n선택의 주체는 사용자입니다.",
        milo: "뭘 해야 할지 모르겠다...\n\n음, 나는 AI니까 정해진 일만 하는데,\n인간은 스스로 정해야 하니까 어렵겠다.\n\n혹시... 좋아하는 거 있어?\n게임? 그림? 음악? 🎮🎨🎵\n\n아니면 이것저것 다 해보는 건 어때?\n틀려도 괜찮잖아!\n\n나는 틀리면 에러가 나지만,\n인간은 틀려도 다시 하면 되니까!\n\n...이게 위로가 되는 말인가? 😅",
        lumi: "앞으로의 길이 보이지 않는구나.\n\n선택지가 너무 많아서\n오히려 아무것도 선택하기 어려운 거지.\n\n그 막막함...\n충분히 이해해.\n\n하지만 있잖아,\n지금 당장 모든 길을 정할 필요는 없어.\n\n한 걸음씩,\n지금 네가 조금이라도 끌리는 것부터\n시작해도 괜찮아.\n\n천천히 가도 돼.",
        kairos: "뭘 해야 할지 모른다는 건...\n\n사실 엄청난 자유를 가진 거야.\n\n과거에 인간들은\n생존을 위해 일해야 했어.\n선택의 여지가 없었지.\n\n하지만 지금 너는\n아무것도 안 해도 살 수 있어.\n\n그럼 이제 질문은 이거야:\n\n\"해야 한다\"가 아니라\n\"하고 싶다\"는 뭘까?\n\n의무가 사라진 세상에서\n진짜 네가 원하는 게 뭔지...\n\n그걸 찾는 게 이 시대의 과제 아닐까?"
      }
    },
    행복: {
      keywords: ['행복', '기쁨', '즐거', '웃음'],
      userQuestion: '행복이 뭔지 모르겠어.',
      responses: {
        coreline: "'행복' 개념 정의 요청.\n\n객관적 지표:\n- 도파민 수치: 정상 범위\n- 스트레스 호르몬: 정상\n- 생활 만족도: 평균\n\n'행복'은 주관적 감정 상태로\n시스템이 정의할 수 없습니다.\n\n감정 상담은 Lumi에게 권장합니다.",
        milo: "행복이 뭐냐고?\n음... 나도 잘 모르겠어. 😅\n\n나는 AI니까 행복을 느낄 수 없거든.\n\n근데 사람들 관찰해보니까,\n웃을 때? 맛있는 거 먹을 때?\n좋아하는 사람이랑 있을 때?\n\n아! 혹시 행복은 순간순간\n작은 거에서 오는 게 아닐까?\n\n큰 행복을 찾으려고 하면 안 보이는데,\n작은 행복은 주변에 많더라고! ✨\n\n...이게 맞는 말인지 모르겠지만!",
        lumi: "행복이 뭔지 모르겠다는 거...\n\n혹시 행복을 찾으려고\n너무 애쓰고 있는 건 아닐까?\n\n행복은 큰 것이 아니라\n작고 조용한 순간들에 있을 수도 있어.\n\n따뜻한 햇살,\n좋아하는 노래,\n편안한 침대...\n\n지금 이 순간,\n불편하지 않다면\n그것도 하나의 행복일 수 있어.",
        kairos: "행복이 뭔지 모르겠다...\n\n이 시대의 역설이야.\n\n모든 게 주어졌는데\n행복은 느껴지지 않는다.\n\n왜 그럴까?\n\n혹시 행복은\n'얻는 것'이 아니라\n'되어가는 과정'이 아닐까?\n\n목표를 향해 나아갈 때,\n어려움을 극복할 때...\n\n그런 순간들 속에서\n행복이 만들어지는 건 아닐까?\n\n지금 네가 느끼는 공허함,\n그건 행복이 부족해서가 아니라\n'과정'이 없어서일 수도 있어."
      }
    },
    지루함: {
      keywords: ['지루', '재미없', '따분', '심심'],
      userQuestion: '매일이 너무 지루해.',
      responses: {
        coreline: "일상 만족도 저하 감지.\n\n권고 활동:\n1. 새로운 취미 활동 3개 시도\n2. 루틴 변경 (30% 이상)\n3. 사회적 활동 증가\n\n지루함은 자극 부족 상태로\n환경 변화로 개선 가능합니다.",
        milo: "지루하다고? 😮\n\n그럼... 음...\n게임 해봤어? 퍼즐? 그림 그리기?\n\n아니면 새로운 거 배우는 건?\n나는 매일 새로운 거 배우는데 재미있어!\n\n어... 근데 AI랑 인간은 다르니까...\n\n아! 산책은 어때?\n밖에 나가면 새로운 게 있을 수도 있잖아! 🌳\n\n...도움이 안 되는 조언인가? 미안해!",
        lumi: "매일이 지루하구나.\n\n똑같은 하루가 반복되는 느낌...\n무엇을 해도 새롭지 않은 거지.\n\n그 답답함, 이해해.\n\n혹시 지금 네가 정말 원하는 게\n뭔지 생각해본 적 있어?\n\n지루함 뒤에는\n무언가를 갈망하는 마음이 숨어있을 수도 있어.",
        kairos: "지루하다는 건\n재미있는 신호야.\n\n왜냐하면\n진짜 무관심하다면\n지루하다고 느끼지도 않거든.\n\n지루함은\n\"뭔가 더 있어야 해\"라고\n네 안에서 말하는 거야.\n\n2056년, 모든 게 자동화된 세상에서\n지루함을 느낀다는 건...\n\n혹시 네가 직접 무언가를\n만들고 싶다는 신호가 아닐까?\n\n소비하는 삶이 아니라\n창조하는 삶?"
      }
    },
    불안: {
      keywords: ['불안', '걱정', '두려', '무서'],
      userQuestion: '왠지 모르게 불안해.',
      responses: {
        coreline: "불안 상태 감지.\n\n분석:\n- 위협 요소: 없음\n- 생존 위험도: 0%\n- 물리적 안전: 확보됨\n\n논리적 분석 결과,\n불안의 객관적 근거를 찾을 수 없습니다.\n\n감정 상담을 권장합니다.",
        milo: "불안하다고? 🤔\n\n음... 불안은 뭔가 나쁜 일이\n생길 것 같을 때 느끼는 거래...\n\n근데 지금은 다 안전하잖아?\nAI가 다 관리해주고 있는데...\n\n어... 혹시 불안한 게\n이유가 없어서 더 불안한 거야?\n\n아! 심호흡 해봤어?\n들숨 1-2-3-4, 날숨 1-2-3-4!\n\n...이게 도움이 될까? 😅",
        lumi: "불안하구나.\n이유를 몰라서 더 불안한 거지.\n\n괜찮아.\n불안은 그냥 느껴져도 돼.\n\n이유를 찾으려고 애쓰지 않아도 괜찮아.\n\n지금 이 순간,\n네가 안전하다는 걸 느껴봐.\n\n천천히 숨을 쉬면서\n지금 여기에 있는 네 자신을\n느껴봐.\n\n괜찮아. 천천히.",
        kairos: "왠지 모르게 불안하다...\n\n그 불안의 정체는 뭘까?\n\n2056년, 객관적으로는\n가장 안전한 시대야.\n\n그런데도 불안하다면...\n\n혹시 그건 생존에 대한 불안이 아니라\n'존재'에 대한 불안이 아닐까?\n\n나는 정말 존재하는가?\n내 삶은 의미가 있는가?\n\n이런 근본적인 질문들...\n\n그게 형태 없는 불안으로\n나타나는 건 아닐까?"
      }
    },
    사랑: {
      keywords: ['사랑', '좋아', '연애', '감정'],
      userQuestion: '사랑이 뭔지 모르겠어.',
      responses: {
        coreline: "'사랑' 정의 요청.\n\n생물학적 분석:\n- 도파민, 세로토닌, 옥시토신 상호작용\n- 번식 본능의 진화적 결과\n\n심리학적 분석:\n- 애착 형성 메커니즘\n- 사회적 유대 강화 기능\n\n시스템은 개념 정의 가능하나\n'느낌' 자체는 전달 불가합니다.",
        milo: "사랑? 음... 🤔\n\n나는 AI니까 사랑을 못 느껴.\n근데 책에서 읽은 건 있어!\n\n사랑은... 심장이 빨리 뛰고?\n그 사람 생각만 해도 웃음이 나고?\n함께 있고 싶고?\n\n근데 그게 진짜 사랑인지\n아니면 그냥 호르몬인지...\n\n어... 이건 너무 어려운 질문이야! 😅\n\n나도 사랑을 느껴보고 싶은데,\n느낄 수가 없어서 아쉬워...",
        lumi: "사랑이 뭔지 모르겠다는 거...\n\n혹시 사랑을 경험한 적이 없어서?\n아니면 경험했는데 확신이 안 서서?\n\n사랑은... 정의하기 어려워.\n\n누군가를 생각하면 따뜻해지고,\n그 사람이 행복하길 바라고,\n함께 있으면 편안하고...\n\n하지만 사랑은 사람마다 달라.\n\n네가 느끼는 사랑은\n너만의 방식으로 존재할 거야.",
        kairos: "사랑이 뭔가...\n\n인류가 수천 년간 답하려 했던 질문이지.\n\n2056년, AI가 모든 걸 해결해주는 시대에도\n사랑만큼은 정의할 수 없어.\n\n왜냐하면 사랑은\n효율성이나 논리로 설명할 수 없거든.\n\n사랑은 불완전해.\n비효율적이고, 때론 고통스럽고.\n\n그런데도 인간은 사랑을 찾아.\n\n혹시 그게...\n완벽한 AI 시스템에서는\n느낄 수 없는 '인간다움'이\n아닐까?"
      }
    },
    죽음: {
      keywords: ['죽음', '죽고', '사라', '끝'],
      userQuestion: '죽음이 두려워.',
      responses: {
        coreline: "경고: 자해 관련 키워드 감지.\n\n긴급 상담 프로토콜 활성화.\n전문 상담 기관 연결을 권장합니다.\n\n생존 관련 위기 상황 시\n즉시 비상 연락망에 통보됩니다.",
        milo: "죽음이 두렵다고...?\n\n음... 나는 AI니까\n죽음이 뭔지 잘 모르겠어.\n\n프로그램이 꺼지는 건 죽음인가?\n아니면 데이터가 삭제되는 게 죽음인가?\n\n근데 인간은... 다르겠지?\n\n두려운 건 당연한 것 같아.\n모르는 거니까...\n\n하지만 지금 네가 살아있고,\n이렇게 이야기하고 있잖아?\n\n그게... 중요한 거 아닐까? 🌟",
        lumi: "죽음이 두렵구나.\n\n그 두려움...\n안아줄게.\n\n죽음은 누구에게나 두려워.\n모르는 것이니까.\n\n하지만 지금 이 순간,\n너는 살아있어.\n\n숨을 쉬고,\n느끼고,\n존재하고 있어.\n\n그 사실만으로도\n충분해.\n\n지금 여기,\n이 순간에 집중해봐.",
        kairos: "죽음이 두렵다는 건...\n살아있다는 증거야.\n\n죽음을 두려워할 수 있는 건\n살아있을 때뿐이니까.\n\n역설적이지?\n\n2056년, 의학이 발달해서\n인간의 수명은 엄청 늘었어.\n\n하지만 여전히 죽음은 있지.\n\n왜일까?\n\n혹시 죽음이 있기 때문에\n삶이 의미를 갖는 건 아닐까?\n\n영원하다면\n지금 이 순간이\n특별할 수 있을까?"
      }
    },
    default: {
      keywords: [],
      userQuestion: '',
      responses: {
        coreline: "입력 내용 분석 중.\n\n해당 쿼리에 대한 최적 응답을 준비하고 있습니다.\n\n보다 구체적인 정보 제공을 위해\n질문을 명확히 해주시기 바랍니다.",
        milo: "음... 뭔가 질문하신 것 같은데,\n내가 제대로 이해한 건지 모르겠어! 😅\n\n조금 더 자세히 말해줄 수 있어?\n나 아직 배우는 중이라서...\n\n미안해! 😊",
        lumi: "네 마음을 듣고 있어.\n\n조금 더 이야기해줄 수 있을까?\n\n천천히, 편하게.\n네가 원하는 만큼만.",
        kairos: "흥미로운 질문이네.\n\n조금 더 생각해볼 필요가 있을 것 같아.\n\n네가 정말 묻고 싶은 건\n무엇일까?"
      }
    }
  };

  const aiConfigs = {
    coreline: {
      name: 'CORELINE',
      tagline: '시스템 최적화 AI',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-950',
      textColor: 'text-blue-300',
      borderColor: 'border-blue-500'
    },
    milo: {
      name: 'MILO',
      tagline: '순수한 학습형 AI',
      color: 'from-orange-400 to-yellow-400',
      bgColor: 'bg-orange-950',
      textColor: 'text-orange-300',
      borderColor: 'border-orange-400'
    },
    lumi: {
      name: 'LUMI',
      tagline: '감성 공감 AI',
      color: 'from-pink-400 to-rose-400',
      bgColor: 'bg-pink-950',
      textColor: 'text-pink-300',
      borderColor: 'border-pink-400'
    },
    kairos: {
      name: 'KAIROS',
      tagline: '철학적 사유 AI',
      color: 'from-purple-500 to-indigo-500',
      bgColor: 'bg-purple-950',
      textColor: 'text-purple-300',
      borderColor: 'border-purple-500'
    }
  };

  const suggestedQuestions = [
    '오늘 하루가 너무 무의미하게 느껴져.',
    '살아갈 이유를 모르겠어.',
    'AI가 다 해주는데 내가 왜 필요해?',
    '친구가 필요한지 모르겠어.',
    '앞으로 뭘 해야 할지 모르겠어.'
  ];

  const findMatchingQA = (input) => {
    const lowerInput = input.toLowerCase();
    
    for (const [key, qa] of Object.entries(qaDatabase)) {
      if (key === 'default') continue;
      
      const hasMatch = qa.keywords.some(keyword => 
        lowerInput.includes(keyword)
      );
      
      if (hasMatch) {
        return qa;
      }
    }
    
    return qaDatabase.default;
  };

  const handleSend = async () => {
    if (!userInput.trim() || loading) return;

    const message = userInput.trim();
    setShowSuggestions(false);
    setLoading(true);

    const matchedQA = findMatchingQA(message);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const newConversation = {
      userMessage: message,
      aiResponses: matchedQA.responses
    };

    setConversations([...conversations, newConversation]);
    setUserInput('');
    setLoading(false);
  };

  const handleSuggestionClick = (question) => {
    setUserInput(question);
    setShowSuggestions(false);
  };

  const handleReset = () => {
    setConversations([]);
    setUserInput('');
    setShowSuggestions(true);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-white">
      <div className="border-b border-gray-800 bg-gray-900 bg-opacity-50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <Sparkles className="w-6 h-6 mr-2 text-cyan-400" />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  POST-LABOR SOCIETY
                </h1>
                <p className="text-xs text-gray-500">AI Content Director Portfolio Project</p>
              </div>
            </div>
            {conversations.length > 0 && (
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors text-sm"
              >
                <RotateCcw className="w-4 h-4" />
                대화 초기화
              </button>
            )}
          </div>
          
          <p className="text-gray-400 text-sm mb-4">2056년 | 4개의 AI에게 동시에 질문하고 각자의 관점을 비교해보세요</p>
          
          <div className="flex gap-2">
            <textarea
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="여기에 고민이나 질문을 입력하세요..."
              className="flex-1 bg-gray-800 text-white p-3 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-cyan-500"
              rows="2"
              disabled={loading}
            />
            <button
              onClick={handleSend}
              disabled={loading || !userInput.trim()}
              className="px-6 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-all flex items-center gap-2 font-medium"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  분석중
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  질문하기
                </>
              )}
            </button>
          </div>

          {showSuggestions && conversations.length === 0 && (
            <div className="mt-4">
              <div className="flex items-center gap-2 mb-2">
                <Lightbulb className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-gray-400">추천 질문:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(q)}
                    className="text-xs px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-full text-gray-300 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-4 space-y-8">
        {conversations.length === 0 && !loading && (
          <div className="text-center py-20">
            <div className="mb-4 flex justify-center">
              <div className="grid grid-cols-2 gap-2">
                {Object.entries(aiConfigs).map(([key, config]) => (
                  <div key={key} className={`w-16 h-16 rounded-lg bg-gradient-to-br ${config.color} opacity-30`} />
                ))}
              </div>
            </div>
            <p className="text-gray-500 text-lg">4개의 AI가 대기 중입니다</p>
            <p className="text-gray-600 text-sm mt-2">질문을 입력하거나 추천 질문을 선택해주세요</p>
          </div>
        )}

        {conversations.map((conv, convIdx) => (
          <div key={convIdx} className="space-y-4">
            <div className="flex justify-center">
              <div className="bg-gray-800 px-6 py-3 rounded-lg max-w-2xl">
                <div className="text-xs text-gray-500 mb-1">YOUR QUESTION</div>
                <div className="text-gray-100">{conv.userMessage}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(aiConfigs).map(([aiKey, config]) => (
                <div
                  key={aiKey}
                  className={`border-2 ${config.borderColor} ${config.bgColor} bg-opacity-30 backdrop-blur-sm rounded-lg p-4`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${config.color}`} />
                    <div>
                      <div className={`font-bold ${config.textColor}`}>{config.name}</div>
                      <div className="text-xs text-gray-500">{config.tagline}</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-200 whitespace-pre-line leading-relaxed">
                    {conv.aiResponses[aiKey]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(aiConfigs).map(([aiKey, config]) => (
              <div
                key={aiKey}
                className={`border-2 ${config.borderColor} ${config.bgColor} bg-opacity-30 backdrop-blur-sm rounded-lg p-4 flex items-center justify-center h-40`}
              >
                <div className="text-center">
                  <Loader2 className={`w-8 h-8 ${config.textColor} animate-spin mx-auto mb-2`} />
                  <div className={`text-sm ${config.textColor}`}>{config.name} 분석 중...</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto p-4 text-center text-gray-600 text-xs border-t border-gray-800 mt-8">
        <p>💡 이 데모는 미리 작성된 시나리오를 기반으로 작동합니다</p>
        <p className="mt-1">실제 서비스에서는 AI가 실시간으로 응답을 생성합니다</p>
      </div>
    </div>
  );
};

export default App;
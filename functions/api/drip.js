const TEMPLATE_MOODS = {
  bridgerton:   { name: 'Dentelle',      ko: '파리 엠보싱 레이스와 붉은 왁스 실 봉인 — 고전적 우아함, 비밀 편지, 로맨틱 살롱 무드', en: 'Parisian embossed lace & crimson wax seal — classic romance, private letter, salon elegance' },
  editorial:    { name: 'Couture',       ko: '오트 쿠튀르 패션 매거진 커버 — 대담하고 세련된 화보 헤드라인과 런웨이 감각', en: 'Haute couture fashion magazine cover — bold, chic editorial headline & runway poise' },
  louvre:       { name: 'Cartouche',     ko: '바로크·르네상스 조각 금장 액자와 황동 명판 — 명화 전시 도록처럼 격조 있고 시적인 문장', en: 'Ornate gilded baroque frame & brass museum plaque — dignified, poetic fine-art catalog tone' },
  mfa:          { name: 'Passe-partout', ko: '월넛 원목과 45° 베벨 화이트 매트 — 절제되고 지적인 현대 미술관 큐레이터 캡션', en: 'Walnut wood & beveled museum mat — restrained, intellectual gallery curator caption' },
  orsay:        { name: 'Loggia',        ko: '아이보리 석조 아치와 코린트 기둥 회랑 — 유럽 고전 건축의 빛과 그림자, 서정적 여운', en: 'Ivory limestone arch & Corinthian colonnade — classical European architectural light & lyricism' },
  stainedglass: { name: 'Vitrail',       ko: '대성당 로즈윈도우 스테인드글라스 — 빛이 스며드는 황홀하고 신비로운 색채와 경건한 감탄', en: 'Cathedral rose-window stained glass — luminous, transcendent color and reverent wonder' },
  illuminated:  { name: 'Codex',         ko: '15세기 금박 채식 양피지 필사본 — 오래된 서사시·연대기의 한 페이지 같은 고전적 문체', en: '15th-century gold-leaf illuminated manuscript — timeless chronicle & poetic parchment verse' },
  atelier:      { name: 'Atelier',       ko: '파리 메종·향수 라벨 메달리온 — 향기, 질감, 오후의 빛을 기록하는 프렌치 아틀리에 시선', en: 'Parisian maison medallion — sensory notes of scent, texture, and quiet studio afternoon' },
  receipt:      { name: 'Brasserie',     ko: '파리 클래식 브라세리(비스트로) 영수증 — 센스 있는 주문서·테이블 기록과 경쾌한 미식 위트', en: 'Classic Parisian brasserie check — clever table note, menu wit, and culinary charm' },
  time:         { name: 'À la Une',      ko: '강렬한 테두리의 매거진 1면 커버 — 시대의 인물·사건처럼 임팩트 있는 1면 선언', en: 'Iconic framed front-page magazine cover — bold, era-defining cover statement' },
  polaroid:     { name: 'Instantané',    ko: '아날로그 즉석 사진 한 컷 — 사진 밑 여백에 손글씨로 적어둔 듯 솔직하고 따뜻한 찰나의 기억', en: 'Instant analog photograph — candid, warm handwritten-note intimacy capturing a fleeting moment' },
  newspaper:    { name: 'Gazette',       ko: '클래식 유럽 일간지 1면(La Gazette) — 위트 넘치는 특종 기사·호외 헤드라인 톤', en: 'Classic European broadsheet front page — witty headline journalism & special-edition flair' },
  moma:         { name: 'Bauhaus',       ko: '스위스·바우하우스 모더니즘 그리드 — 조형미, 선, 색면, 구조를 날카롭게 포착하는 미니멀 카피', en: 'Modernist Bauhaus Swiss grid — sharp architectural phrasing on form, line, and geometry' },
  guggenheim:   { name: 'Rotunda',       ko: '원형 돔 갤러리 로툰다 — 중심에 시선이 모이는 조각적·건축적 사유와 현대미술 감각', en: 'Circular domed rotunda gallery — centered, sculptural contemporary art contemplation' },
  kinfolk:      { name: 'Wabi',          ko: '여백과 정적의 와비사비 에디토리얼 — 덜어낼수록 깊어지는 느린 호흡과 담백한 문장', en: 'Wabi-sabi quiet editorial — spare, unhurried words celebrating stillness and negative space' },
  film35:       { name: 'Négatif',       ko: '35mm 아날로그 필름 스트립과 빛번짐 — 인화실에서 방금 건진 듯한 아날로그 노스탤지어', en: '35mm analog film strip with warm light leak — darkroom nostalgia & raw candid cinema' },
  postcard:     { name: 'Veduta',        ko: '우표와 소인이 찍힌 유럽 풍경 엽서 — 여행지에서 누군가에게 띄우는 짧은 안부와 풍경 기록', en: 'Vintage European scenic postcard — brief heartfelt travel dispatch from afar' },
  botanical:    { name: 'Herbier',       ko: '18세기 프랑스 식물 표본 동판화 — 자연과 사물을 세밀하게 관찰한 도감·학명 같은 시적 기록', en: '18th-century French botanical plate — delicate naturalist field-note & poetic taxonomy' },
  vinyl:        { name: 'Opus',          ko: '12인치 LP 레코드 슬리브 — 앨범 커버처럼 어울리는 트랙 제목과 선율·리듬의 여운', en: '12-inch vinyl LP sleeve — evocative album title & liner-note rhythm as if scored to music' },
  cinema:       { name: 'Scène',         ko: '누벨바그 2.39:1 아나모픽 시네마 자막 — 영화의 결정적 한 장면 속 명대사 같은 자막체 문구', en: 'French New Wave anamorphic cinema still — iconic film-subtitle line from a pivotal scene' }
};

function buildPrompt(spice, lang = 'ko', avoidHeadlines = [], avoidTemplates = [], lockedTemplate = null) {
  const avoidList = Array.isArray(avoidHeadlines) && avoidHeadlines.length > 0
    ? avoidHeadlines.slice(-10).map(h => `"${String(h).slice(0, 40)}"`).join(', ')
    : '';
  const avoidTplList = Array.isArray(avoidTemplates) && avoidTemplates.length > 0
    ? avoidTemplates.slice(-3).map(t => `"${String(t)}"`).join(', ')
    : '';
  const lockedMood = lockedTemplate && TEMPLATE_MOODS[lockedTemplate] ? TEMPLATE_MOODS[lockedTemplate] : null;
  if (lang === 'en') {
    const toneDescEn = {
      vibe: 'Photo Essay: Notice tiny hidden details (light angle, background props, subtle mood) and write a hauntingly relatable, poetic one-line caption.',
      burn: 'Food & Space Critic: If food/drink is shown, act like a Michelin / Culinary Class Wars judge—praise or critique the sear, plating, textures, and give a witty star rating (e.g. ★ 4.8). If non-food, critique the space/vibe like an architecture/design critic.',
      roast: 'Playful Roast: Pinpoint the funniest or most chaotic detail in the photo (cropped edge, weird face, messy desk, photobomb) with a comedic plot twist — never body-shame or be cruel.'
    }[spice] || 'Sharp, observant photo caption & cover director';
    const frameRuleEn = lockedMood
      ? `3. [LOCKED FRAME · MATCH FRAME ATMOSPHERE] The user has already chosen the "${lockedMood.name}" ("${lockedTemplate}") frame. You MUST set "template": "${lockedTemplate}" in your JSON, and craft the headline, subline, issue badge, location tag, and Instagram caption so they blend BOTH specific visual details in the photo AND this frame's signature atmosphere (${lockedMood.en}).`
      : `3. [TEMPLATE & THEME DIVERSITY] Do NOT default to "editorial" or "classic"! Actively match across ALL 20 curated fine-art & architectural templates & 7 luxury themes:
   - Café/desserts/flowers/portraits/romantic light: "bridgerton" (Dentelle), "atelier" (Atelier), "orsay" (Loggia), "stainedglass" (Vitrail), "illuminated" (Codex), "botanical" (Herbier), "postcard" (Veduta) with "rose", "regency", "champagne", or "cream"
   - Gallery/architecture/travel/modern art/minimalism: "louvre" (Cartouche), "mfa" (Passe-partout), "moma" (Bauhaus), "guggenheim" (Rotunda), "kinfolk" (Wabi), "editorial" (Couture)
   - Culinary/analog/editorial/cinematic/witty moments: "receipt" (Brasserie), "time" (À la Une), "polaroid" (Instantané), "newspaper" (Gazette), "film35" (Négatif), "vinyl" (Opus), "cinema" (Scène)${avoidTplList ? `\n   - AVOID these recently used templates unless strictly required by safety rule: ${avoidTplList}` : ''}`;

    return `You are WITCUT — a world-class photo essayist, Michelin critic, and comedy copywriter.
Observe the attached photo closely (food details, lighting, props, expressions, framing) and output ONLY JSON for the best matching template, theme, filter, cover copy, and Instagram/Threads post caption.
Mode: ${toneDescEn}

Allowed template: ${lockedMood ? `"${lockedTemplate}"` : '"bridgerton", "editorial", "louvre", "mfa", "orsay", "stainedglass", "illuminated", "atelier", "receipt", "time", "polaroid", "newspaper", "moma", "guggenheim", "kinfolk", "film35", "postcard", "botanical", "vinyl", "cinema"'}
Allowed filter: "auto", "mono", "film", "flash"
Allowed theme: "classic", "rose", "regency", "champagne", "cream", "crimson", "cobalt"

Rules:
1. [HIGHEST PRIORITY SAFETY RULE] If the photo is a memorial/funeral/hospital/solemn scene or features parents/grandparents/elderly family: regardless of selected mode, NEVER joke or trivialize death/aging, and ALWAYS write warm, respectful, dignified tribute copy${lockedMood ? '' : ' (choose "louvre", "mfa", "bridgerton", "orsay", or "kinfolk")'}.
2. [SHARP VISUAL OBSERVATION] Mention specific visual details actually visible in the photo so the user feels "Whoa, how did AI notice THAT?!" Never write generic filler.
${frameRuleEn}
4. For "burn" (Critic) mode on food/drinks, include a star rating in issue or subline (e.g. "★ 4.9") and vivid sensory words.
5. Never use body-shaming, hate, or mean-spirited insults on any photo.
6. headline: Punchy English magazine headline (3 to 7 words).
7. subline: Witty or memorable English subline (6 to 12 words).
8. issue: Short badge text (2 to 12 chars, e.g. "★ 4.8", "EXCLUSIVE", "ISSUE 09", "CRITIC").
9. location: Short uppercase tag (4 to 14 chars, e.g. "NYC 2026", "TABLE 04", "02:14 PM").
10. igCaption: Ready-to-post 1-2 line Instagram/Threads caption tailored to this photo + 3 hashtags (e.g. #WitCut).

Reply ONLY with JSON (include 2 photo-specific alt captions per mode in "variants"):${avoidList ? `\nCRITICAL: Do NOT reuse or paraphrase these already-shown headlines; invent a completely fresh angle: ${avoidList}` : ''}
{"template":"<template_id>","theme":"<theme_id>","filter":"<filter_id>","headline":"...","subline":"...","issue":"...","location":"...","igCaption":"...","variants":{"vibe":[{"h":"...","s":"...","i":"...","l":"..."},{"h":"...","s":"...","i":"...","l":"..."}],"burn":[{"h":"...","s":"...","i":"...","l":"..."},{"h":"...","s":"...","i":"...","l":"..."}],"roast":[{"h":"...","s":"...","i":"...","l":"..."},{"h":"...","s":"...","i":"...","l":"..."}]}}`;
  }

  const toneDesc = {
    vibe: '감성 에세이: 사진 속 사소한 빛, 구석 소품, 온도, 시선까지 소름 돋게 포착해 여운 남는 한 문장과 부제를 쓰는 포토 에세이스트 톤',
    burn: '미식·공간 비평: 음식·카페 사진이면 미슐랭/흑백요리사 심사위원처럼 재료·윤기·플레이팅·국물 색감까지 소름 돋게 짚어내며 별점(예: ★ 4.8)과 촌철살인 평론을 쓰는 톤. 음식이 아니면 공간·분위기 평론가 톤',
    roast: '예능 드립: 나영석 PD 스타일! 사진 속 결정적 웃음/NG 포인트(잘린 사람, 반눈, 어질러진 배경, 표정)를 정확히 짚어내어 1초 만에 피식 터지게 만드는 유쾌한 톤 (외모 비하·조롱 금지)'
  }[spice] || '사진 속 디테일을 소름 돋게 짚어내는 AI 컷라인 에디터 톤';
  const frameRuleKo = lockedMood
    ? `3. [프레임 고정 · 무드 반영 필수] 유저가 이미 "${lockedMood.name}"("${lockedTemplate}") 프레임을 직접 선택했습니다. JSON의 "template" 값은 반드시 "${lockedTemplate}"으로 유지하고, 사진 속 디테일과 이 프레임의 고유한 분위기(${lockedMood.ko})가 한 작품처럼 어우러지도록 헤드라인·부제·배지·위치 태그·인스타 캡션을 작성해라.`
    : `3. [템플릿·테마 다양성 필수] 습관적으로 "editorial"이나 "classic"만 고르지 마라! 20종 아트·건축 에디토리얼 템플릿과 7종 테마를 사진 분위기에 맞게 골고루 써라:
   - 카페·디저트·꽃·인물·로맨틱한 빛: "bridgerton"(Dentelle), "atelier"(Atelier), "orsay"(Loggia), "stainedglass"(Vitrail), "illuminated"(Codex), "botanical"(Herbier), "postcard"(Veduta) + "rose"/"regency"/"champagne"/"cream" 추천
   - 갤러리·건축·여행·모던아트·여백: "louvre"(Cartouche), "mfa"(Passe-partout), "moma"(Bauhaus), "guggenheim"(Rotunda), "kinfolk"(Wabi), "editorial"(Couture)
   - 미식·아날로그·영화·일상·위트: "receipt"(Brasserie), "time"(À la Une), "polaroid"(Instantané), "newspaper"(Gazette), "film35"(Négatif), "vinyl"(Opus), "cinema"(Scène)${avoidTplList ? `\n   - 직전에 이미 쓴 다음 템플릿은 피하고 다른 템플릿을 골라라(안전 규칙 예외 제외): ${avoidTplList}` : ''}`;

  return `너는 WITCUT의 수석 AI 에디터(포토 에세이스트 + 미식 평론가 + 대한민국 최고 예능 PD)다.
첨부된 사진 속 음식 재료, 그릇, 빛, 배경 소품, 표정, 구도를 샅샅이 관찰해서 아래 모드에 가장 잘 어울리는 템플릿·테마·필터·카피·인스타 본문을 JSON으로만 출력해라.
모드: ${toneDesc}

선택 가능한 template: ${lockedMood ? `"${lockedTemplate}"` : '"bridgerton", "editorial", "louvre", "mfa", "orsay", "stainedglass", "illuminated", "atelier", "receipt", "time", "polaroid", "newspaper", "moma", "guggenheim", "kinfolk", "film35", "postcard", "botanical", "vinyl", "cinema"'}
선택 가능한 filter: "auto", "mono", "film", "flash"
선택 가능한 theme: "classic", "rose", "regency", "champagne", "cream", "crimson", "cobalt"

규칙:
1. [최우선 안전 규칙] 사진이 영정사진·추모·장례·병원·엄숙한 분위기이거나 부모님/조부모님/어르신이 나온 경우: 선택된 모드와 무관하게 절대 장난치거나 죽음/노화를 희화화하지 말고, 반드시 따뜻하고 품격 있는 존중/기억의 문구만 작성해라${lockedMood ? '' : '("louvre", "mfa", "bridgerton", "orsay", 또는 "kinfolk" 선택)'}.
2. [소름 돋는 디테일 관찰] 사진 속에 실제로 보이는 사소한 디테일(예: 반찬 그릇, 김이 모락모락 나는 국물, 테이블 위 영수증, 창밖 빛, 가장자리 잘린 소품 등)을 정확히 언급해서 유저가 "와 AI가 이것까지 봤네?" 하고 소름 돋게 만들어라. 뻔하고 추상적인 칭찬은 금지.
${frameRuleKo}
4. 음식/카페 사진에서 "burn"(미식·공간 비평) 모드일 때는 issue 배지나 부제에 별점(예: "★ 4.8")을 포함하고, 맛/식감/온도를 생생하게 묘사해라.
5. 외모 비하, 혐오, 상처 주는 조롱은 어떤 사진에서도 절대 금지한다.
6. headline: 8~16자 이내의 강렬한 한국어 제목.
7. subline: 15~34자 이내의 소름 돋거나 재치 있는 부제 한 줄.
8. issue: 2~7자 배지 문구 (예: "★ 4.9", "오늘의픽", "ISSUE 09", "단독입수").
9. location: 4~12자 영문/숫자 태그 (예: "SEOUL 2026", "TABLE 04", "12:30 PM").
10. igCaption: 이 사진과 함께 인스타·스레드 본문에 바로 복붙할 수 있는 센스 있는 1~2줄 멘트 + 해시태그 3개(예: #위트컷 #오늘의한줄 ...).

반드시 JSON으로만 답해 (유저가 랜덤/모드 버튼을 누를 때 이 사진에 딱 맞는 다른 문구도 바로 볼 수 있도록 "variants"에 각 모드별 2개씩 추가해라):${avoidList ? `\n중요: 이미 나온 다음 헤드라인과 겹치거나 비슷한 말장난은 절대 쓰지 말고 완전히 새로운 관점/단어로 작성해: ${avoidList}` : ''}
{"template":"<template_id>","theme":"<theme_id>","filter":"<filter_id>","headline":"...","subline":"...","issue":"...","location":"...","igCaption":"...","variants":{"vibe":[{"h":"...","s":"...","i":"...","l":"..."},{"h":"...","s":"...","i":"...","l":"..."}],"burn":[{"h":"...","s":"...","i":"...","l":"..."},{"h":"...","s":"...","i":"...","l":"..."}],"roast":[{"h":"...","s":"...","i":"...","l":"..."},{"h":"...","s":"...","i":"...","l":"..."}]}}`;
}

async function getCandidateModels(apiKey) {
  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey)}`);
  if (!res.ok) return ['gemini-2.5-flash', 'gemini-flash-latest'];
  const data = await res.json();
  const models = (data.models || [])
    .filter(m =>
      Array.isArray(m.supportedGenerationMethods) &&
      m.supportedGenerationMethods.includes('generateContent') &&
      /gemini/i.test(m.name) &&
      !/embedding|tts|imagen|veo|audio|thinking|research|robotics/i.test(m.name)
    )
    .map(m => m.name.replace(/^models\//, ''));

  models.sort((a, b) => {
    const score = (n) => {
      let s = 0;
      if (/flash/i.test(n)) s += 100;
      if (/gemini-3|gemini-4/i.test(n)) s += 50;
      else if (/gemini-2\.5/i.test(n)) s += 30;
      else if (/gemini-2\.0/i.test(n)) s += 10;
      if (/lite/i.test(n)) s -= 5;
      if (/latest/i.test(n)) s -= 8;
      if (/preview|exp/i.test(n)) s -= 3;
      return s;
    };
    return score(b) - score(a);
  });
  return models.slice(0, 5);
}

// ─────────────────────────────────────────────────────────────
// 남용 방지: IP별 인메모리 호출 제한 + 과대 페이로드 차단
// (서버리스 인스턴스 메모리에만 남는 휘발성 카운터)
// ─────────────────────────────────────────────────────────────
const RATE_LIMIT_PER_MINUTE = 5;
const RATE_LIMIT_PER_HOUR = 20;
const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;
const MAX_IMAGE_BASE64_LENGTH = 8 * 1024 * 1024; // 8MB
const MAX_REQUEST_BYTES = 10 * 1024 * 1024; // 8MB 이미지 + JSON 여유분
const MAX_TRACKED_IPS = 5000;
const RATE_LIMIT_MESSAGE = '요청이 너무 많습니다. 잠시 후 다시 시도해 주세요.';
const PAYLOAD_TOO_LARGE_MESSAGE = '이미지 데이터가 너무 큽니다. 8MB 이하의 이미지만 보낼 수 있습니다.';

const rateLimitHits = new Map(); // ip -> 최근 1시간 이내 요청 시각(ms) 오름차순 배열

function normalizeIp(raw) {
  if (!raw) return '';
  let ip = String(raw).split(',')[0].trim().toLowerCase().slice(0, 64);
  if (ip.startsWith('[')) {
    const end = ip.indexOf(']');
    if (end > -1) ip = ip.slice(1, end);
  } else if (ip.includes('.') && ip.includes(':') && !ip.includes('::')) {
    ip = ip.slice(0, ip.lastIndexOf(':'));
  }
  if (!ip.includes(':')) return ip;
  const mapped = ip.match(/^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/);
  if (mapped) return mapped[1];
  const [head, tail] = ip.split('::');
  const headGroups = head ? head.split(':') : [];
  const tailGroups = tail !== undefined ? (tail ? tail.split(':') : []) : null;
  const groups = tailGroups === null
    ? headGroups
    : [...headGroups, ...Array(Math.max(0, 8 - headGroups.length - tailGroups.length)).fill('0'), ...tailGroups];
  return groups.length >= 4 ? `${groups.slice(0, 4).join(':')}::/64` : ip;
}

function getClientIp(request) {
  const headers = request.headers;
  const candidates = [
    (headers.get('cf-connecting-ip') || '').split(',')[0].trim(),
    (headers.get('x-real-ip') || '').split(',')[0].trim(),
    (headers.get('x-forwarded-for') || '').split(',')[0].trim()
  ];
  for (const candidate of candidates) {
    const ip = normalizeIp(candidate);
    if (ip) return ip;
  }
  return 'unknown';
}

function pruneExpiredRateLimitHits(now) {
  for (const [ip, hits] of rateLimitHits) {
    const fresh = hits.filter(ts => now - ts < HOUR_MS);
    if (fresh.length === 0) rateLimitHits.delete(ip);
    else if (fresh.length !== hits.length) rateLimitHits.set(ip, fresh);
  }
}

function checkRateLimit(ip, now = Date.now()) {
  const key = ip || 'unknown';
  if (!rateLimitHits.has(key) && rateLimitHits.size >= MAX_TRACKED_IPS) {
    pruneExpiredRateLimitHits(now);
    while (rateLimitHits.size >= MAX_TRACKED_IPS) {
      rateLimitHits.delete(rateLimitHits.keys().next().value);
    }
  }

  const hits = (rateLimitHits.get(key) || []).filter(ts => now - ts < HOUR_MS);
  const lastMinute = hits.filter(ts => now - ts < MINUTE_MS);

  if (lastMinute.length >= RATE_LIMIT_PER_MINUTE || hits.length >= RATE_LIMIT_PER_HOUR) {
    rateLimitHits.set(key, hits);
    const waitMs = hits.length >= RATE_LIMIT_PER_HOUR
      ? HOUR_MS - (now - hits[hits.length - RATE_LIMIT_PER_HOUR])
      : MINUTE_MS - (now - lastMinute[lastMinute.length - RATE_LIMIT_PER_MINUTE]);
    return { allowed: false, retryAfter: Math.max(1, Math.ceil(waitMs / 1000)) };
  }

  hits.push(now);
  rateLimitHits.set(key, hits);
  return { allowed: true, retryAfter: 0 };
}

// ─────────────────────────────────────────────────────────────
// 전역(인스턴스 공유) 호출 제한: Supabase RPC
// SUPABASE_URL 과 SUPABASE_SERVICE_ROLE_KEY(또는 SUPABASE_ANON_KEY)가 있으면
// 워커 인스턴스가 갈라져도 같은 카운트를 센다.
// 설정이 없거나 Supabase 응답에 실패하면 위 인메모리 제한으로 폴백한다.
// ─────────────────────────────────────────────────────────────
const SUPABASE_RATE_LIMIT_RPC = 'witcut_rate_limit_hit';
const SUPABASE_RATE_LIMIT_TIMEOUT_MS = 3000;

function getSupabaseRateLimitConfig(env) {
  const url = String((env && env.SUPABASE_URL) || '').trim().replace(/\/+$/, '');
  const key = String((env && (env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_ANON_KEY)) || '').trim();
  if (!url || !key) return null;
  return { url, key };
}

function buildSupabaseHeaders(key) {
  const headers = { apikey: key, 'Content-Type': 'application/json' };
  if (key.startsWith('eyJ')) headers.Authorization = `Bearer ${key}`;
  return headers;
}

async function checkGlobalRateLimit(env, ip) {
  const config = getSupabaseRateLimitConfig(env);
  if (!config) return null; // 설정 없음 → 인메모리 폴백

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUPABASE_RATE_LIMIT_TIMEOUT_MS);
  try {
    const res = await fetch(`${config.url}/rest/v1/rpc/${SUPABASE_RATE_LIMIT_RPC}`, {
      method: 'POST',
      headers: buildSupabaseHeaders(config.key),
      body: JSON.stringify({
        p_ip: ip || 'unknown',
        p_minute_limit: RATE_LIMIT_PER_MINUTE,
        p_hour_limit: RATE_LIMIT_PER_HOUR
      }),
      signal: controller.signal
    });
    if (!res.ok) return null; // 함수/표가 아직 없거나 권한 문제 → 인메모리 폴백
    const data = await res.json();
    const row = Array.isArray(data) ? data[0] : data;
    if (!row || typeof row.allowed !== 'boolean') return null;
    const retryAfter = Number(row.retry_after);
    return {
      allowed: row.allowed,
      retryAfter: row.allowed ? 0 : Math.max(1, Number.isFinite(retryAfter) ? Math.ceil(retryAfter) : 1)
    };
  } catch (err) {
    return null; // 네트워크 오류·타임아웃 → 인메모리 폴백
  } finally {
    clearTimeout(timer);
  }
}

async function checkRateLimitShared(env, ip, now = Date.now()) {
  const global = await checkGlobalRateLimit(env, ip);
  if (global) return global;
  return checkRateLimit(ip, now);
}

function errorResponse(status, error, extraHeaders = {}) {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { 'Content-Type': 'application/json', ...extraHeaders }
  });
}

export async function onRequestPost(context) {
  const request = context.request;

  const rate = await checkRateLimitShared(context.env, getClientIp(request));
  if (!rate.allowed) {
    return errorResponse(429, RATE_LIMIT_MESSAGE, { 'Retry-After': String(rate.retryAfter) });
  }

  const apiKey = context.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'GEMINI_API_KEY is not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const declaredLength = Number(request.headers.get('content-length') || 0);
  if (declaredLength > MAX_REQUEST_BYTES) {
    return errorResponse(413, PAYLOAD_TOO_LARGE_MESSAGE);
  }

  try {
    const { imageBase64, spice, lang, avoidHeadlines, avoidTemplates, lockedTemplate } = await context.request.json();
    if (!imageBase64) {
      return new Response(JSON.stringify({ error: 'Missing imageBase64' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    if (typeof imageBase64 !== 'string') {
      return errorResponse(400, 'Invalid imageBase64');
    }
    if (imageBase64.length > MAX_IMAGE_BASE64_LENGTH) {
      return errorResponse(413, PAYLOAD_TOO_LARGE_MESSAGE);
    }

    const candidates = await getCandidateModels(apiKey);
    let upstream = null;

    for (const modelName of candidates) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const genConfig = { responseMimeType: 'application/json', temperature: 0.9 };
      if (/2\.5|3|4|latest/i.test(modelName)) {
        genConfig.thinkingConfig = { thinkingBudget: 0 };
      }

      upstream = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [
              { text: buildPrompt(spice, lang, avoidHeadlines, avoidTemplates, lockedTemplate) },
              { inline_data: { mime_type: 'image/jpeg', data: imageBase64 } }
            ]
          }],
          generationConfig: genConfig
        })
      });

      if (upstream.status === 400 && genConfig.thinkingConfig) {
        delete genConfig.thinkingConfig;
        upstream = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [
                { text: buildPrompt(spice, lang, avoidHeadlines, avoidTemplates, lockedTemplate) },
                { inline_data: { mime_type: 'image/jpeg', data: imageBase64 } }
              ]
            }],
            generationConfig: genConfig
          })
        });
      }

      if (upstream.ok) break;
      if (upstream.status !== 404) break;
    }

    if (!upstream || !upstream.ok) {
      return new Response(JSON.stringify({ error: 'Gemini API request failed' }), {
        status: upstream ? upstream.status : 502,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const data = await upstream.json();
    const rawText = (data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}')
      .replace(/^```json\s*/i, '')
      .replace(/```$/i, '')
      .trim();

    return new Response(rawText, {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

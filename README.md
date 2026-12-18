# WITCUT — AI가 읽어주는 내 사진 한 줄

- **Live App**: https://witcut-press.vercel.app

설치 없이 브라우저에서 바로 실행되는 모바일 웹앱입니다.  
음식·카페·일상 사진 속 디테일을 AI가 포착해 **감성 에세이 · 큐레이터·비평 · 재치 위트** 3가지 모드와 **20종 파인아트·건축 에디토리얼 프레임(Dentelle · Couture · Cartouche · Passe-partout · Loggia · Vitrail · Codex · Atelier · Brasserie · À la Une · Instantané · Gazette · Bauhaus · Rotunda · Wabi · Négatif · Veduta · Herbier · Opus · Scène)**, 그리고 인스타·스레드용 본문 캡션까지 한 번에 완성합니다.

## 1. 로컬에서 AI 비전 테스트하기
1. 브라우저에서 앱을 엽니다.
2. 사진을 올린 뒤 우측 **`AI 맞춤`** 버튼을 누릅니다.
3. 로컬 환경에서는 API 키 입력창이 뜨며, Google AI Studio에서 발급받은 Gemini API 키(`AIza...`)를 입력하면 브라우저에 임시 저장되어 바로 테스트할 수 있습니다.

## 2. 무료 배포하기 (API 키 보안 포함)
이 저장소에는 **Vercel**과 **Cloudflare Pages** 둘 다 지원하는 서버리스 프록시가 포함되어 있어, 배포 시 API 키가 외부에 노출되지 않습니다.

### Vercel 배포
1. 저장소를 Vercel에 연결합니다.
2. Project Settings → Environment Variables에 `GEMINI_API_KEY`를 추가합니다.
3. 배포 완료! (`/api/drip` 자동 동작)

### Cloudflare Pages 배포
1. 저장소를 Cloudflare Pages에 연결합니다.
2. Settings → Environment variables에 `GEMINI_API_KEY`를 추가합니다.
3. 배포 완료! (`/functions/api/drip.js`가 `/api/drip`으로 자동 동작)

## 3. 〈살롱 방명록 · 작은 전시실〉 Supabase 연동 (선택)
방문자들의 후기와 전시 작품을 저장·공유하려면 무료 Supabase 프로젝트에서 아래만 설정하세요:
1. **SQL Editor**에서 테이블 생성:
```sql
create table if not exists witcut_salon (
  id bigint generated always as identity primary key,
  author text not null default 'Anonyme',
  note text default '',
  template text default 'Atelier',
  image_url text,
  approved boolean not null default true,
  created_at timestamptz not null default now()
);
```
2. **Storage**에서 `salon` 버킷을 생성하고 **Public**으로 설정합니다.
3. Vercel(또는 Cloudflare) 환경변수에 아래 2개를 추가합니다:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (또는 RLS 정책을 연 `SUPABASE_ANON_KEY`)

## 방문 통계

Vercel Web Analytics를 사용합니다. `index.html`의 `/_vercel/insights/script.js`가 방문자·페이지뷰를 수집합니다.

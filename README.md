마지막 업데이트: 2023-05-19

# Helper – AI 여행 일정 추천
여행 날짜, 지역, 필수 방문지를 입력하면 OpenAI(text-davinci-003)로 시간대별 일정을 제안하고 Kakao 지도와 함께 보여주는 Next.js 13 프로젝트입니다. 생성된 일정은 로그인 사용자별로 저장/불러오기 지원하며, 가이드북은 요청 시 즉시 생성해 화면에 제공합니다.

## 주요 기능
- 일정 생성: 시작·종료일, 지역, 필수 방문지를 입력하면 AI가 시간대별 일정과 좌표를 생성
- 지도 시각화: Kakao Map으로 추천 장소를 마커/경로로 표시
- 일정 관리: 생성된 일정을 사용자별로 저장/불러오기(Firebase)
- 가이드북: 확정 일정 기반으로 여행 팁/설명을 한 번 더 생성해 화면에 출력(실시간 생성, 저장 대상은 일정만)

## 기술 스택
- Next.js 13 / React 18 — 프론트엔드 & API 라우트
- OpenAI(text-davinci-003) — 일정/가이드북 생성
- Kakao Map SDK — 위치/동선 시각화
- Firebase — 로그인 및 일정 저장소
- GitHub — 버전 관리

## 동작 흐름
1) 사용자가 날짜·지역·필수 방문지를 입력  
2) `/api/generate`가 OpenAI에 일정 생성을 요청 → 시간대별 텍스트와 좌표를 수신  
3) 화면에 일정 표와 Kakao Map 경로/마커를 함께 표시  
4) 확정된 일정으로 다시 OpenAI를 호출해 가이드북 문구를 생성  
5) 로그인 상태면 일정을 저장해 두고, 이후 재접속 시 불러오기(가이드북은 매 호출 시 생성)

## 가이드북(Ai's Guide Book)
- 일정에 포함된 장소 목록을 기반으로 한 번 더 OpenAI를 호출해 연속된 가이드 텍스트를 생성
- 구성 예시: 여행 컨셉 소개 → 날짜별 동선 요약 → 각 장소 설명/추천 포인트 → 주변 맛집/카페 → 이동 시 주의사항
- UI: 텍스트 가이드와 이미지를 나란히 배치, “처음으로” 버튼으로 입력 단계로 회귀

## 프로젝트 구조(요약)
- `pages/` — Next.js 라우트
  - `index.js` 메인 소개/가이드
  - `api/generate.js` OpenAI로 일정 생성
  - `make/` 지역·일정 생성 관련 페이지
  - `recommend/`, `schedule/` 등 일정/게시 뼈대
- `components/`
  - `common/` Hero 등 공통 UI
  - `make/` 지역 카드, Kakao Map 컴포넌트
  - `BackgroundImage.js`, `Seo.js` 등 레이아웃 유틸
- `public/` 정적 자산, `styles/` 전역/페이지 스타일

## 한계 & 개선 포인트
- GPT가 반환하는 장소/좌표 정확도가 들쭉날쭉할 수 있어, Kakao/공공데이터 API로 좌표를 검증·보정하는 단계가 필요합니다.
- 한국 지역 데이터 커버리지 한계로 동일 장소 반복/오타가 발생할 수 있어 프롬프트 튜닝과 최신 모델 도입이 도움됩니다.
- 토큰 사용량이 커질 수 있으므로 프롬프트 간소화, 일정/가이드북 호출 분리 등으로 비용을 최적화해야 합니다.

## 설치 및 실행
1) 의존성 설치: `npm install`
2) 개발 서버: `npm run dev`
3) 브라우저: `http://localhost:3000`

## 환경 변수
1) `.env.example`를 복사해 `.env` 생성 후 값 설정
```
OPENAI_API_KEY=your-openai-api-key
KAKAO_API_KEY=your-kakao-rest-api-key
```
- `.env`, `.env.local` 등은 이미 `.gitignore` 처리됨
- 기존 키가 유출됐다면 새 키로 교체

## API
- `POST /api/generate`
  - body: `startDate`, `endDate`, `place`(여행지), `destination`(필수 방문지)
  - 응답: 시간대별 일정 텍스트(가이드북 생성에 재사용)

// src/data/projects.js
const getImageUrl = (path) => {
    return new URL(`../assets/images/${path}`, import.meta.url).href
}

const getScreenshots = (images) => images.map(img => getImageUrl(img))

export const projects = [
    {
        id: 11,
        title: 'DIBE2 App',
        type: 'Personal',
        category: 'Music Streaming App',
        platform: 'mobile',
        period: '2026.07 - 현재',
        shortDescription: '화면을 꺼도 끊기지 않는 DIBE2 음악 스트리밍 안드로이드 앱',
        fullDescription: `
            웹으로 운영하던 음악 스트리밍 서비스 DIBE2를 Flutter 안드로이드 앱으로 옮겼습니다.
            모바일 브라우저에서는 화면을 끄거나 다른 앱으로 넘어가면 음악이 멈추는 한계가 있어,
            재생을 네이티브로 처리해 백그라운드 재생과 잠금화면 컨트롤을 지원하는 것이 출발점이었습니다.

            지인들이 실제로 쓰면서 주는 피드백을 반영해 지금까지 20번 넘게 업데이트했습니다.
            • audio_service 기반 백그라운드 재생, 잠금화면·알림 미디어 컨트롤
            • 오디오와 영상 모드를 오가도 재생 위치가 그대로 이어지는 전환
            • 곡마다 다른 음량을 고르게 맞추는 음량 정규화
            • 기존 웹 서비스의 API와 로그인(구글·카카오)을 그대로 재사용

            스토어를 거치지 않는 배포 체계도 직접 만들었습니다.
            로그인한 사용자만 APK를 받을 수 있게 하고, 앱이 새 버전을 감지해 안에서 바로 업데이트하며,
            릴리스 스크립트가 서명을 검증한 뒤에만 배포되도록 했습니다.
            재생이 끊기는 문제는 실기기에서 직접 원인을 찾아 청크 단위 다운로드로 해결했습니다.
        `,
        image: getImageUrl('dibe2app/main.jpg'),
        screenshots: getScreenshots([
            'dibe2app/main.jpg',
            'dibe2app/1.jpg',
            'dibe2app/2.jpg',
            'dibe2app/3.jpg',
            'dibe2app/4.jpg',
        ]),
        technologies: ['Flutter', 'Dart', 'just_audio', 'audio_service', 'video_player', 'Netlify Functions', 'JWT'],
        features: [
            '백그라운드 재생과 잠금화면·알림 미디어 컨트롤',
            '오디오 ↔ 영상 모드 전환 시 재생 위치 유지',
            '트랙별 음량 정규화',
            'Top 100 차트, 테마 플레이리스트, 가사',
            '구글·카카오 소셜 로그인',
            '로그인 사용자 전용 배포와 인앱 자동 업데이트',
        ],
    },
    {
        id: 10,
        title: 'autoGOM',
        type: 'Personal',
        category: 'Payment SaaS',
        platform: 'web',
        period: '2026.04 - 현재',
        shortDescription: 'K-POP 공동구매 주최자를 위한 결제 자동화 SaaS',
        fullDescription: `
            K-POP 공동구매(GO)를 운영하는 주최자(GOM)의 가장 큰 고통 —
            참여자 결제를 일일이 대조하고, 송장을 하나씩 보내고, DM에 시달리는 일 —
            을 자동화하는 SaaS입니다. 도메인(autogom.app)부터 시장 조사·출시까지 1인으로 끌고 왔습니다.

            핵심은 결제 자동화입니다.
            • PayPal Invoicing API + 웹훅으로 참여자 결제를 주문에 자동 매칭 (수동 대조 0)
            • Goods & Services 기반 구매자 보호, 환불·취소 흐름 처리
            • 주문·배송·트래킹 관리 + 참여자용 트래킹 페이지
            • PayPal 수수료를 국가별로 계산해 참여자 인보이스에 반영하는 정산 로직

            Next.js(서버 액션·route handler) + Supabase(Postgres·RLS) + PayPal로
            프론트부터 결제·DB·인증·메일까지 직접 구축했고,
            봇 차단·rate limit·법적 문서(ToS/Privacy)·SEO까지 실서비스 운영 관점으로 만들었습니다.
        `,
        image: getImageUrl('autogom/main.png'),
        screenshots: getScreenshots([
            'autogom/main.png',
            'autogom/1.png',
            'autogom/2.png',
            'autogom/3.png',
        ]),
        technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'PayPal API', 'Resend', 'Tailwind CSS', 'Vercel'],
        features: [
            'PayPal Invoicing + 웹훅으로 참여자 결제 → 주문 자동 매칭',
            'Goods & Services 구매자 보호 · 환불/취소 처리',
            '주문·배송·트래킹 관리 + 참여자 트래킹 페이지',
            'PayPal 수수료 국가별 자동 정산 (참여자 인보이스 반영)',
            'Supabase RLS 보안 · 봇 차단 · rate limit',
        ],
        liveLink: 'https://autogom.app/',
    },
    {
        id: 9,
        title: '코디캣',
        type: 'Personal',
        category: 'AI Shopping',
        platform: 'web',
        period: '2026.06 - 현재',
        shortDescription: 'SNS 코디 사진 한 장으로 옷 아이템을 찾아주는 AI 쇼핑 서비스',
        fullDescription: `
            SNS에서 본 코디 사진 한 장을 올리면, AI가 옷 아이템을 분리해
            네이버 쇼핑에서 비슷한 스타일의 상품을 일괄로 찾아주는 서비스입니다. 한국·모바일 전용.

            사진 업로드 → Gemini가 이미지에서 아이템(상의·하의·신발 등)을 추출 →
            아이템별로 네이버 쇼핑을 검색해 상품 카드로 제공합니다.

            Next.js 단일 스택으로 앱과 API(route handler)를 통합해 직접 구축했습니다.
            • Gemini(Vision)로 이미지 → 의류 아이템 추출, 네이버 쇼핑 API 연동
            • 이미지 해시(SHA-256) 캐싱으로 동일 사진 재요청 시 AI 재호출 0 (비용 절감)
            • 봇·남용 차단: Origin 게이트·매직바이트 검증·rate limit (개인/전체 예산 분리)
            • 결과 영속화 + 공유 페이지(/result/[id]), Neon(Postgres) + Drizzle
            • 네이버 검색 노출(SEO)·업로드 이미지 다운스케일 등 실서비스 운영 고려

            개인 프로젝트지만 AI 연동부터 비용·남용·배포까지 실제 운영 관점으로 만들었습니다.
        `,
        image: getImageUrl('codicat/main.png'),
        screenshots: getScreenshots([
            'codicat/main.png',
            'codicat/1.jpg',
            'codicat/2.jpg',
        ]),
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Gemini API', '네이버 쇼핑 API', 'Neon (Postgres)', 'Drizzle ORM', 'Netlify'],
        features: [
            'AI(Gemini) 기반 코디 사진 → 의류 아이템 추출',
            '아이템별 네이버 쇼핑 "비슷한 스타일" 상품 검색',
            '이미지 해시 캐싱으로 AI 호출 비용 절감',
            '봇·남용 차단 (Origin 게이트·rate limit)',
            '결과 영속화 + 공유 링크',
        ],
        liveLink: 'https://codicat.dimad.kr/',
    },
    {
        id: 8,
        title: 'WithU',
        type: 'Personal',
        category: 'Couple Schedule App',
        platform: 'mobile',
        period: '2025.03 - 현재',
        shortDescription: '두 사람이 일정을 공유·조율하는 Flutter 커플 앱',
        fullDescription: `
            두 사람이 일정을 공유하고, 겹치는 시간과 빈 시간을 한눈에 파악하는
            Flutter 기반 커플 일정 앱입니다. 실제로 매일 사용하며 지속적으로 운영·개선하고 있습니다.

            Flutter + Firebase로 클라이언트부터 서버까지 직접 구축했습니다.
            • Firestore 실시간 동기화(StreamBuilder)로 두 기기 간 일정 즉시 반영
            • Cloud Functions 기반 푸시 알림 — 일정 추가/수정/삭제·댓글·매일 아침 일정 요약
            • Google Calendar 양방향 동기화 (기기별 이벤트 추적 구조 직접 설계)
            • Firestore 보안 규칙, FCM 토큰 생명주기 관리, GitHub Actions 자동 배포(CI/CD)

            규모는 2인용이지만, 운영하며 마주친 문제들 — 타임존 경계 버그,
            삭제·수정 race condition, cold start 알림 처리 — 을 직접 디버깅하고 안정화했습니다.
        `,
        image: getImageUrl('withu/main.jpg'),
        screenshots: getScreenshots([
            'withu/main.jpg',
            'withu/1.jpg',
            'withu/2.jpg',
        ]),
        technologies: ['Flutter', 'Dart', 'Firebase Firestore', 'Cloud Functions', 'FCM', 'Google Calendar API', 'Material 3', 'GitHub Actions'],
        features: [
            '두 기기 간 일정 실시간 동기화 (Firestore StreamBuilder)',
            '홈 / 달력 / 주간 3개 뷰 — 겹치는 시간·빈 시간 파악',
            'Cloud Functions 푸시 알림 (일정·댓글·일일 요약)',
            'Google Calendar 양방향 동기화',
            '일정 댓글 기능',
            'GitHub Actions 자동 배포 (CI/CD)',
        ],
    },
    {
        id: 7,
        title: '프로틴프라이스',
        type: 'Personal',
        category: 'Product Comparison Web',
        period: '2025.03 - 2025.06',
        shortDescription: '단백질 보충제 가격 추적 및 비교 서비스',
        fullDescription: `
            단백질 보충제의 가격 변동을 자동으로 추적하고,
            보기 쉬운 그래프로 보여주는 실시간 비교 서비스입니다.

            소비자 입장에서 가장 중요한 ‘가격’을 기준으로
            언제 구매하는 것이 좋은지 판단할 수 있도록 만든 프로젝트입니다.

            매일 가격 데이터를 수집하고, 브랜드별·성분별 비교는 물론
            g당 단백질 단가 기준으로 정렬이 가능하여
            실질적인 쇼핑 결정을 돕는 데 초점을 두었습니다.

            클라이언트(사용자)가 모바일에서도 편리하게 이용할 수 있도록
            반응형 UI를 구성하고, 속도와 안정성을 고려해
            클라우드 서버 환경에 직접 배포해 운영 중입니다.
        `,
        image: getImageUrl('proteinprice/main.png'),
        screenshots: getScreenshots([
            'proteinprice/main.png',
            'proteinprice/1.png',
            'proteinprice/2.png',
            'proteinprice/3.png',
        ]),
        technologies: ['Vue 3', 'Vite', 'Express.js', 'Node.js', 'AWS EC2', 'Nginx', 'MongoDB Atlas', 'Cheerio'],
        features: [
            '자동화된 가격 크롤링 및 DB 저장',
            '가격 변동 시각화 그래프 제공',
            'g당 단백질 가격 정렬 및 비교 기능',
            '검색/필터링을 통한 제품 탐색',
            '모바일 반응형 UI',
            'Express 기반 서버와 EC2 배포 환경 구성',
            'SEO 최적화로 검색 유입 고려',
        ],
        liveLink: 'https://protein.dimad.kr',
    },
    {
        id: 6,
        title: '최고의 계산기 모음',
        type: 'Personal',
        category: 'Web Application',
        period: '2024.10 - 2024.10',
        shortDescription: '종합 계산기 웹 서비스',
        fullDescription: `
            언제 어디서나 필요한 계산을 쉽고 빠르게 할 수 있는 종합 계산기 서비스입니다.

            React를 활용하여 개발한 다양한 계산기 모음 웹 애플리케이션입니다.
            일상생활의 여러 분야에서 필요한 계산 기능을 카테고리별로 제공합니다.

            카테고리별 주요 계산기:
            • 건강 - 칼로리, BMR, BMI, 체지방률, 체수분량, 심박수, 운동칼로리, 허리-엉덩이 비율, 단백질 섭취량 계산
            • 부동산 - 주택담보대출, 임대료 대비 구매 가격, 부동산 투자 수익률, 부동산 보유세 계산
            • 재정 - 대출 상환, 적금/예금, 연금, 부가가치세, 월급 실수령액 계산
            • 취미 - 여행 경비, 사진 용량, 음악 BPM 계산
            
            주요 특징:
            • 직관적인 카테고리 구성으로 필요한 계산기를 빠르게 찾기
            • 모바일에 최적화된 디자인으로 언제 어디서나 편리하게
            • 정확한 수식과 알고리즘으로 신뢰할 수 있는 결과
            • 깔끔한 결과 정리로 한눈에 파악
        `,
        image: getImageUrl('calculator.png'),
        screenshots: getScreenshots([
            'calculator.png',
            'calculator_1.png',
            'calculator_2.png',
            'calculator_3.png',
        ]),
        technologies: ['React', 'TailwindCSS', 'React Router', 'GitHub Pages'],
        features: [
            '주요 카테고리별 계산기 제공',
            '20개 이상의 다양한 계산기 구현',
            '카테고리별 직관적 네비게이션',
            '모바일 최적화 UI/UX',
            '정확한 계산 알고리즘',
            '사용자 친화적 입력 폼',
            '상세한 계산 설명 제공'
        ],
        liveLink: 'https://dodamking.github.io/calculator/',
        githubLink: 'https://github.com/dodamking/calculator'
    },
    {
        id: 5,
        title: '너플리스',
        type: 'Personal',
        category: 'Mobile Application',
        period: '2024.08 - 2024.08',
        shortDescription: '모바일 SNS/커뮤니티 앱',
        fullDescription: `
            너의 플레이리스트를 보여줘.
            
            Flutter를 활용하여 개발한 모바일 SNS/커뮤니티 앱입니다.
            사용자 친화적인 인터페이스와 함께 다양한 소셜 기능을 제공합니다.
     
            주요 기능:
            • 안전한 인증 시스템
              - 이메일 기반 로그인
              - 생체 인증(지문 인식) 지원
              - 자동 로그인
            
            • 커뮤니티 핵심 기능
              - 게시글 작성 및 사진 업로드
              - 댓글과 대댓글 시스템
              - 게시글 좋아요
              - 실시간 댓글 수와 좋아요 수 표시
            
            • 사용자 경험
              - Material Design 기반 직관적인 UI
              - 자연스러운 화면 전환
              - 최적화된 반응 속도
        `,
        image: getImageUrl('maplis/5.png'),
        screenshots: getScreenshots([
            'maplis/0.png',
            'maplis/1.png',
            'maplis/2.png',
            'maplis/3.png',
            'maplis/4.png',
            'maplis/5.png',
            'maplis/6.png',
            'maplis/7.png',
            'maplis/8.png',
        ]),
        technologies: [
            'Flutter',
            'Supabase',
            'Provider State Management',
            'Biometric Authentication',
        ],
        features: [
            '생체 인증 로그인',
            '게시글 작성 및 사진 업로드',
            '댓글/대댓글 시스템',
            '게시글 좋아요',
            '사용자 프로필 관리',
            '실시간 소통 기능'
        ],
        githubLink: 'https://github.com/DodamKing/maplis'
    },
    {
        id: 4,
        title: 'DIBE2',
        type: 'Personal',
        category: 'Music Streaming Service',
        period: '2024.08 - 현재',
        shortDescription: '실시간 음원 스트리밍 서비스',
        fullDescription: `
            좋아하는 음악을 언제 어디서나 편리하게 즐길 수 있는 음원 스트리밍 서비스입니다.

            Nuxt.js 프레임워크를 사용한 음원 스트리밍 서비스입니다. Express.js와 미들웨어 패턴을 활용한 
            백엔드 API를 구현하여 실시간 음원 스트리밍을 제공하며, 사용자 경험에 중점을 둔 UI/UX를 구현했습니다.
            
            주요 개발 내용:
            • Custom Media Session API를 활용한 웹 플레이어 구현
            • PM2와 Nginx를 활용한 서버 관리 및 보안 설정
            • MongoDB Atlas를 활용한 데이터베이스 설계 및 최적화
            • JWT 기반 인증 및 소셜 로그인(Google, Kakao) 구현
            • 관리자 대시보드를 통한 사용자/음원 관리 시스템
            
            기술적 성과:
            • Express 미들웨어를 통한 체계적인 에러 핸들링 구현
            • Nginx GeoIP 모듈을 활용한 해외 IP 차단 및 악성 트래픽 대응
            • DB Connection Pool 최적화로 메모리 누수 현상 해결
            • 자동화된 음원 차트 업데이트 시스템 구축

            서비스 특징:
            • 실시간 음원 차트로 인기곡 바로 확인
            • 끊김 없는 고품질 스트리밍 제공
            • 개인 맞춤 플레이리스트 관리
            • 구글/카카오 계정으로 간편 로그인
        `,
        image: getImageUrl('dibe2/dibe2.png'),
        screenshots: getScreenshots([
            'dibe2/dibe2_1.png',
            'dibe2/dibe2.png',
            'dibe2/dibe2_2.png',
            'dibe2/dibe2_3.png',
            'dibe2/dibe2_4.png',
            'dibe2/dibe2_5.png',
            'dibe2/dibe2_6.png',
            'dibe2/dibe2_7.png',
            'dibe2/dibe2_8.png',
        ]),
        technologies: ['Nuxt 2', 'Express.js', 'Express Middleware', 'MongoDB Atlas', 'AWS EC2', 'Nginx', 'PM2',],
        features: [
            '커스텀 미디어 컨트롤러가 적용된 웹 플레이어',
            '실시간 음원 차트 자동 업데이트',
            '개인화된 플레이리스트 관리',
            '소셜 로그인(Google, Kakao) 지원',
            '관리자 대시보드(음원/사용자 관리, 통계)',
            '방문자 통계 및 스트리밍 분석'
        ],
        liveLink: 'https://dibe2.dimad.kr',
        githubLink: 'https://github.com/dodamking/dibe2'
    },
    {
        id: 3,
        title: 'StockMaster',
        type: 'Personal',
        category: 'Financial Tech',
        period: '2024.06 - 2024.06',
        shortDescription: '포트폴리오 모니터링 및 리밸런싱 자동화 앱',
        fullDescription: `
            내 투자 현황을 한눈에 파악하고 효율적으로 관리할 수 있는 포트폴리오 관리 앱입니다.

            • 실시간 주식 데이터 연동으로 정확한 포트폴리오 가치 평가
            • 목표 비중 설정 시 자동 리밸런싱 계산 알고리즘 구현
            • Flutter를 활용한 크로스 플랫폼 지원으로 접근성 향상
            • AWS 인프라 구축으로 안정적인 서비스 제공
        `,
        image: getImageUrl('stock.jpg'),
        screenshots: getScreenshots([
            'stock.jpg',
            'stock_1.jpg',
            'stock_2.jpg',
        ]),
        technologies: ['Flutter', 'Flask', 'AWS', 'Hive'],
        features: [
            '실시간 포트폴리오 모니터링',
            '원클릭 리밸런싱 계산',
        ],
        githubLink: 'https://github.com/dodamking/stock-master'
    },
    {
        id: 2,
        title: 'HeadlineHub',
        type: 'Personal',
        category: 'Content Platform',
        period: '2024.01 - 2024.01',
        shortDescription: '실시간 뉴스 통합 및 개인화 서비스 플랫폼',
        fullDescription: `
            다양한 뉴스 소스를 통합하여 사용자 맞춤형 뉴스 서비스를 제공하는 플랫폼입니다.
            
            • 주요 언론사 실시간 뉴스 수집 및 분류
            • 키워드 기반 검색 및 필터링 시스템 구현
            • Redis 캐싱을 통한 응답 속도 최적화
            • FastAPI를 이용한 크롤링으로 응답 속도 최적화
            • MongoDB를 활용한 효율적인 데이터 관리
            
            Spring Boot와 Vue.js를 활용한 풀스택 개발로,
            안정적이고 사용자 친화적인 서비스를 구현했습니다.
        `,
        image: getImageUrl('headlinehub.png'),
        screenshots: getScreenshots([
            'headlinehub.png',
        ]),
        technologies: ['Vue.js', 'FastAPI', 'Spring Boot', 'MongoDB'],
        features: [
            '실시간 뉴스 집계',
            '키워드 기반 검색',
            '뉴스 스크랩 기능'
        ],
        githubLink: 'https://github.com/dodamking/headlineHub'
    },
    {
        id: 1,
        title: 'DDMusic',
        type: 'Personal',
        category: 'Streaming Service',
        period: '2022.01 - 2022.05',
        shortDescription: '실시간 차트 기반 음원 스트리밍 서비스',
        fullDescription: `
            최신 음원 차트를 실시간으로 확인하고 바로 들을 수 있는 음악 스트리밍 서비스입니다.
            
            • Python과 Selenium을 활용한 실시간 TOP 100 차트 수집
            • 자체 개발 웹 플레이어로 끊김 없는 스트리밍 제공
            • 음원 플레이 통계
            • 사용자 게시판
            • 관리자 기능
            
            JSP와 Spring Framework를 기반으로 개발되었으며,
            사용자별 플레이리스트 기능으로 개인화된 음악 경험을 제공합니다.
        `,
        image: getImageUrl('ddmusic.png'),
        screenshots: getScreenshots([
            'ddmusic.png',
            'ddmusic_1.png',
            'ddmusic_2.png',
            'ddmusic_3.png',
        ]),
        technologies: ['Java', 'Spring', 'MySQL', 'JSP'],
        features: [
            '실시간 음원 차트',
            '커스텀 웹 플레이어',
            '플레이리스트 관리',
            '게시판',
        ],
        githubLink: 'https://github.com/DodamKing/DDMusic'
    }
];
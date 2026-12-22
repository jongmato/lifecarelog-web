import type { SiteLocale } from './site-metadata.ts'

type Guide = {
  intro: string
  faq: readonly (readonly [question: string, answer: string])[]
}

const guides: Record<SiteLocale, Record<string, Guide>> = {
  ko: {
    madilog: {
      intro: '마디로그는 사진과 스티커로 꾸미는 다이어리와 플래너예요. 일상 기록과 오늘의 일정을 한곳에 두고 싶은 iPhone·iPad 사용자를 위한 앱이에요. 기본 다이어리와 일정은 가입 없이 무료로 시작할 수 있어요.',
      faq: [
        ['마디로그를 쓰려면 가입해야 하나요?', '기본 다이어리와 일정은 가입 없이 쓸 수 있어요. 기기 간 동기화를 사용하려면 로그인해요.'],
        ['사진으로 꾸민 일기와 할 일을 같이 볼 수 있나요?', '사진, 스티커, 글로 일기를 꾸미고 같은 앱에서 일정과 할 일을 챙길 수 있어요.'],
        ['시간 기록은 어떻게 하나요?', '하루를 10분 칸으로 나눈 시간표에 색을 칠해 기록할 수 있어요.'],
      ],
    },
    wedday: {
      intro: '위디데이는 결혼 비용과 일정, 할 일을 모아 보는 iPhone 앱이에요. 결혼을 준비하는 두 사람이 계약금과 잔금을 함께 챙길 때 써요. 한국 App Store에서 무료로 내려받을 수 있어요.',
      faq: [
        ['낸 돈과 앞으로 낼 돈이 나뉘어 보이나요?', '계약금, 중도금, 잔금, 추가금을 나눠 적으면 이미 낸 돈과 앞으로 낼 돈을 따로 볼 수 있어요.'],
        ['짝꿍과 같이 쓸 수 있나요?', '가입한 뒤 짝꿍을 초대해 예산, 일정, 할 일을 함께 정리할 수 있어요.'],
        ['결혼일이 바뀌면 할 일 날짜는 어떻게 되나요?', '결혼일에 맞춰 채워진 기본 할 일 중 아직 끝내지 않은 항목의 날짜도 함께 옮겨져요.'],
      ],
    },
    kpeek: {
      intro: 'KPEEK은 한국의 여행지와 팝업, 축제를 지도로 살펴보는 웹 가이드예요. 서울·부산 등에서 무엇을 할지 고르는 여행자를 위한 서비스예요. 지도와 여행 팁은 가입 없이 무료로 볼 수 있어요.',
      faq: [
        ['설치하거나 가입해야 하나요?', '웹브라우저에서 바로 열고 지도와 여행 정보를 볼 수 있어요.'],
        ['어떤 여행 정보를 볼 수 있나요?', '지역별 장소, 새 가게, 축제와 팝업, 교통 등 여행 팁을 살펴볼 수 있어요.'],
        ['어떤 언어로 볼 수 있나요?', '한국어, 영어, 일본어로 열 수 있어요.'],
      ],
    },
    planq: {
      intro: 'Plan Q는 시장 지표와 기업 실적을 읽는 웹 서비스예요. 해외주식에 투자하며 금리와 실적을 직접 확인하고 싶은 개인을 위한 자료예요. 공개 시장 데이터와 월요일 뉴스레터는 무료이고, 유료판 Pro는 맛보기를 볼 수 있어요.',
      faq: [
        ['무료로 무엇을 볼 수 있나요?', '공개 시장 데이터와 월요일 뉴스레터를 볼 수 있어요.'],
        ['Pro는 어떤 내용인가요?', '기업 실적과 시장 데이터를 더 깊이 살펴보는 유료판이에요. 현재 공개된 소개에서 Pro가 다루는 내용과 맛보기를 확인할 수 있어요.'],
        ['종목을 추천하나요?', 'Plan Q는 금리와 실적 같은 시장 데이터를 읽는 자료예요. 종목 추천은 제공하지 않아요.'],
      ],
    },
    endshot: {
      intro: '끝샷은 작업 전후 사진으로 완료 보고서와 짧은 영상을 만드는 웹 도구예요. 청소나 시공 현장에서 작업 결과를 사진으로 전하는 분을 위한 도구예요. 가입 없이 웹에서 바로 무료로 써 볼 수 있어요.',
      faq: [
        ['어떤 결과물을 만들 수 있나요?', '작업 전후 사진을 넣어 완료 보고서와 짧은 영상을 만들 수 있어요.'],
        ['사진을 올리면 어디에서 보고서가 만들어지나요?', '보고서, 사진, 영상은 브라우저 안에서 처리돼요.'],
        ['작업 중인 내용은 어디에 저장되나요?', '작성 중인 작업은 사용 중인 브라우저에 저장돼요.'],
      ],
    },
    boknyang: {
      intro: '복냥 대사찰은 고양이들과 작은 절을 가꾸는 모바일 게임이에요. 고양이가 사는 공간을 차근차근 꾸미는 게임을 좋아하는 분을 위해 만들고 있어요. iOS·Android 출시와 무료 이용 범위는 준비 중이에요.',
      faq: [
        ['어떤 게임인가요?', '고양이들과 작은 절을 가꾸는 게임이에요.'],
        ['어떤 기기에서 나올 예정인가요?', 'iOS와 Android 출시를 준비 중이에요.'],
        ['지금 설치할 수 있나요?', '출시를 준비하고 있어요. 이 페이지에서 개발 중인 화면을 볼 수 있어요.'],
      ],
    },
  },
  en: {
    madilog: {
      intro: 'Madilog is a diary and planner you can decorate with photos and stickers. It’s for iPhone and iPad users who want to keep a daily page and their plans together. You can start with the basic diary and planner for free without an account.',
      faq: [
        ['Do I need an account?', 'You can use the basic diary and planner without one. Sign in if you want to sync between devices.'],
        ['Can I use my own photos?', 'Yes. You can place your photos, stickers, and text on a diary page.'],
        ['What does the time tracker do?', 'It splits the day into ten-minute blocks that you can color in as you go.'],
      ],
    },
    kpeek: {
      intro: 'KPEEK is a web guide to places, festivals, and pop-ups in Korea. It’s for travelers deciding where to go and what to do. The map and travel tips are free to browse without an account.',
      faq: [
        ['Do I need to install an app?', 'No. Open KPEEK in your web browser to view the map and guides.'],
        ['What can I find on the map?', 'Explore places, shops, festivals, and pop-ups by region, including Seoul and Busan.'],
        ['Which languages are available?', 'KPEEK is available in Korean, English, and Japanese.'],
      ],
    },
  },
  ja: {
    madilog: {
      intro: 'マディログは、写真やシールで飾れる日記と手帳のアプリです。iPhone・iPadで日々の記録と予定をひとつにまとめたい方に向いています。基本の日記・予定管理は登録なしで無料で始められます。',
      faq: [
        ['会員登録は必要ですか？', '基本の日記・予定管理は登録なしで使えます。端末間で同期する場合はログインが必要です。'],
        ['自分で撮った写真を使えますか？', '写真やシール、文字を日記のページに貼り付けられます。'],
        ['時間の記録はどう使いますか？', '一日を10分ごとに区切り、マスに色を塗って記録できます。'],
      ],
    },
    kpeek: {
      intro: 'KPEEKは、韓国のお店やイベントを地図で探せるウェブガイドです。ソウルや釜山などで旅先を決めたい方に向いています。地図と旅行のヒントは、登録なしで無料で読めます。',
      faq: [
        ['アプリのインストールは必要ですか？', 'ウェブブラウザで地図やガイドをすぐに見られます。'],
        ['どんな情報が載っていますか？', '地域ごとのお店やお祭り、ポップアップ、交通などの旅のヒントを見られます。'],
        ['どの言語で読めますか？', '韓国語・英語・日本語で読めます。'],
      ],
    },
  },
}

export const productGuide = (id: string, locale: SiteLocale) => guides[locale][id]

export const faqHeading = { ko: '자주 묻는 질문', en: 'Frequently asked questions', ja: 'よくある質問' }

export function productSchema({
  id, name, intro, canonical, locale, image, url, faq,
}: {
  id: string
  name: string
  intro: string
  canonical: string
  locale: SiteLocale
  image?: string
  url?: string
  faq: Guide['faq']
}) {
  const app = id === 'madilog' || id === 'wedday' || id === 'boknyang'
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': app ? 'SoftwareApplication' : 'WebApplication',
        '@id': `${canonical}#application`,
        name,
        description: intro,
        url: url ?? canonical,
        inLanguage: locale,
        ...(image ? { screenshot: image } : {}),
        ...(app ? { operatingSystem: id === 'boknyang' ? 'iOS, Android' : 'iOS' } : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: faq.map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer },
        })),
      },
    ],
  }
}

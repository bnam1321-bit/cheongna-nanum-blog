import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import FloatingBar from "./components/FloatingBar";
import Footer from "./components/Footer";
import { SITE_URL } from "@/lib/constants";

// 구조화 데이터 (Schema.org JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${SITE_URL}/#clinic`,
  "name": "청라나눔내과의원",
  "alternateName": "청라나눔내과",
  "description": "인천광역시 서구 청라국제도시에 위치한 소화기 내과 전문의 2인 진료 의원. 위·대장내시경, 국가건강검진 및 채용검진, 고혈압·당뇨병·고지혈증 만성질환 관리, 복부·갑상선 초음파 클리닉, 수액 치료.",
  "image": `${SITE_URL}/images/clinic-interior.jpg`,
  "url": SITE_URL,
  "telephone": "032-567-0750",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "인천광역시 서구 청라한내로 90 MK뷰 빌딩 5층",
    "addressLocality": "서구",
    "addressRegion": "인천광역시",
    "postalCode": "22724",
    "addressCountry": "KR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 37.537,
    "longitude": 126.676
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Thursday", "Friday"],
      "opens": "08:30",
      "closes": "18:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Wednesday",
      "opens": "08:30",
      "closes": "13:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "08:30",
      "closes": "13:30"
    }
  ],
  "medicalSpecialty": ["InternalMedicine", "Gastroenterologic"]
};

// Noto Sans KR - 한글 최적화 웹폰트
const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: '--font-noto',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "청라나눔내과 | 인천 서구 소화기내과 전문의 진료",
  description: "인천 서구 청라나눔내과, 소화기 내과 전문의 2인 진료, 위·대장내시경, 국가건강검진·채용검진, 만성질환 관리 및 초음파 클리닉 안내.",
  keywords: "인천 서구 내과, 인천서구내과, 청라신도시내과, 청라동내과, 청라나눔내과, 건강검진, 위내시경, 대장내시경",
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: SITE_URL,
    siteName: '청라나눔내과',
    title: '청라나눔내과 | 인천 서구 소화기내과 전문의 진료',
    description: '인천 서구 청라국제도시 소화기 내과 전문의 2인 진료 의원. 위·대장내시경, 건강검진, 만성질환 관리, 초음파 클리닉.',
    images: [
      {
        url: '/images/clinic-interior.jpg',
        width: 1200,
        height: 630,
        alt: '청라나눔내과',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${notoSansKR.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main>
          {children}
        </main>
        <Footer />
        <FloatingBar />
      </body>
    </html>
  );
}

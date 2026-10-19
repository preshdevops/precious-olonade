import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Precious Oluwasegun Olonade - Product Builder & Computer Scientist",
  description:
    "Computer Scientist and product builder. Designing and engineering software and products that solve real-world problems.",
  metadataBase: new URL("https://www.madebypresh.tech"),
  alternates: {
    canonical: "https://www.madebypresh.tech",
  },
  openGraph: {
    title: "Precious Oluwasegun Olonade - Product Builder & Computer Scientist",
    description:
      "Independent product builder and Computer Scientist. Selected work includes Dabaar, editorial-muse, Curious Bright, Privora, and Makarios.",
    url: "https://www.madebypresh.tech",
    siteName: "Precious Oluwasegun Olonade",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/me.jpg",
        width: 800,
        height: 800,
        alt: "Precious Oluwasegun Olonade",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Precious Oluwasegun Olonade - Product Builder & Computer Scientist",
    description:
      "Computer Scientist building products that solve real-world problems. Build with intention. Ship with purpose.",
    images: ["/me.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://www.madebypresh.tech/#person",
        name: "Precious Oluwasegun Olonade",
        alternateName: ["Presh", "Precious Olonade"],
        url: "https://www.madebypresh.tech",
        image: "https://www.madebypresh.tech/me.jpg",
        jobTitle: "Product Builder & Computer Scientist",
        description:
          "Computer Scientist and product builder. Designing and engineering software and products that solve real-world problems.",
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Osun State University",
        },
        sameAs: [
          "https://github.com/preshdevops",
          "https://www.linkedin.com/in/precious-olonade/",
          "https://preciouswrites.vercel.app",
        ],
        knowsAbout: [
          "Product Development",
          "Software Engineering",
          "Computer Science",
          "Rust",
          "React",
          "Next.js",
          "Django",
          "PostgreSQL",
          "Kotlin",
          "Jetpack Compose",
          "Web Crypto API",
          "Privacy-Preserving Systems",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://www.madebypresh.tech/#website",
        url: "https://www.madebypresh.tech",
        name: "Precious Oluwasegun Olonade",
        description:
          "Personal portfolio and product showcase of Precious Oluwasegun Olonade, featuring Dabaar, editorial-muse, Curious Bright, Privora, and Makarios.",
        publisher: {
          "@id": "https://www.madebypresh.tech/#person",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": "https://www.madebypresh.tech/#profilepage",
        url: "https://www.madebypresh.tech",
        name: "Precious Oluwasegun Olonade - Portfolio & Products",
        mainEntity: {
          "@id": "https://www.madebypresh.tech/#person",
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://www.madebypresh.tech/#projects",
        name: "Things I've Built",
        description:
          "Selected software products and engineering projects by Precious Oluwasegun Olonade.",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "SoftwareApplication",
              name: "Dabaar",
              description:
                "Desktop app built with Rust and React that turns long videos into short-form clips.",
              applicationCategory: "MultimediaApplication",
              operatingSystem: "Desktop",
              url: "https://github.com/preshdevops/dabar",
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "SoftwareApplication",
              name: "editorial-muse",
              description: "Minimal editorial letter website.",
              applicationCategory: "WebApplication",
              operatingSystem: "Web",
              url: "https://editorial-muse.pxxl.click",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "CreativeWork",
              name: "Curious Bright",
              description: "Digital platform collaboration. Frontend developer.",
              url: "https://www.madebypresh.tech#work",
            },
          },
          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@type": "SoftwareApplication",
              name: "Privora",
              description:
                "Privacy tool for keeping personal files secure with client-side encryption.",
              applicationCategory: "SecurityApplication",
              operatingSystem: "Web",
              url: "https://www.madebypresh.tech#work",
            },
          },
          {
            "@type": "ListItem",
            position: 5,
            item: {
              "@type": "SoftwareApplication",
              name: "Makarios",
              description:
                "Android mobile application for daily affirmations and personal growth.",
              applicationCategory: "LifestyleApplication",
              operatingSystem: "Android",
              url: "https://www.madebypresh.tech#work",
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="p:domain_verify" content="13e5b81713a7bd1485cad7146cb39b7c" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Epilogue:ital,wght@0,300..900;1,300..900&family=JetBrains+Mono:wght@400;500;600&family=Spectral:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-[#0B0C0E] text-[#F4F4F6]">{children}</body>
    </html>
  );
}

import "~/styles/globals.css";

import { type Metadata } from "next";
import { notFound } from "next/navigation";

import { inter } from "~/app/fonts/inter";
import { copy, isLang } from "~/components/cv-copy";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(copy).map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { name, role, description } = copy[lang];
  return { title: `${name}, ${role}`, description };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={`${inter.className} scheme-light-dark`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'function apply(){try{document.documentElement.dataset.theme=localStorage.theme??""}catch{}}apply();addEventListener("pageshow",apply)',
          }}
        />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              prefetch: [
                { where: { href_matches: "/*" }, eagerness: "moderate" },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-cv-bg">{children}</body>
    </html>
  );
}

import { notFound } from "next/navigation";
import { ClientLayout } from "../../components/client-layout";
import { getDictionary } from "../../lib/i18n";
import { normalizeLocale } from "../../lib/locale";
import { dmSans, spaceGrotesk } from "../../lib/fonts";

const THEME_INIT_SCRIPT = `(() => {
  try {
    const stored = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolved = stored === "light" || stored === "dark" ? stored : (prefersDark ? "dark" : "light");
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(resolved);
  } catch {
    document.documentElement.classList.add("dark");
  }
})();`;

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ locale: "en" }, { locale: "tr" }];
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  if (locale !== rawLocale) {
    notFound();
  }

  const dict = getDictionary(locale);
  return (
    <html lang={locale} className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className={`${dmSans.variable} ${spaceGrotesk.variable} antialiased`}>
        <ClientLayout dict={dict} locale={locale}>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}

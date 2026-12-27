import { notFound } from "next/navigation";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Stack } from "@/components/Stack";
import { Work } from "@/components/Work";
import { getDictionary } from "@/i18n";
import { isLocale } from "@/i18n/config";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <>
      <Hero dict={dict.hero} />
      <Work locale={locale} dict={dict.work} />
      <About dict={dict.about} />
      <Stack dict={dict.stack} />
      <Contact dict={dict.contact} />
    </>
  );
}

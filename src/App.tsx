import { useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
import Coaches from "./components/Coaches";
import Faq from "./components/Faq";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import Hero from "./components/Hero";
import JoinCta from "./components/JoinCta";
import JoinModal from "./components/JoinModal";
import Programs from "./components/Programs";
import Voices from "./components/Voices";
import WhyDot from "./components/WhyDot";
import { BackToTop, MobileBar, ScrollProgress } from "./components/Floating";

export default function App() {
  const [joinOpen, setJoinOpen] = useState(false);
  const [plan, setPlan] = useState("");

  const openJoin = useCallback((nextPlan?: string) => {
    setPlan(nextPlan ?? "");
    setJoinOpen(true);
  }, []);

  const closeJoin = useCallback(() => setJoinOpen(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <div dir="rtl" lang="fa" className="relative min-h-screen overflow-x-clip bg-cream pb-24 text-ink lg:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-[13px] focus:font-bold focus:text-cream"
        >
          رفتن به محتوای اصلی
        </a>

        <ScrollProgress />
        <Header onJoin={() => openJoin()} />

        <main id="main">
          <Hero onJoin={() => openJoin()} />
          <Programs onJoin={openJoin} />
          <WhyDot onJoin={() => openJoin("هنوز مطمئن نیستم")} />
          <Coaches />
          <Voices />
          <Gallery />
          <JoinCta onJoin={() => openJoin()} />
          <Faq />
        </main>

        <Footer />
        <MobileBar onJoin={() => openJoin()} />
        <BackToTop />
        <JoinModal open={joinOpen} plan={plan} onClose={closeJoin} />
      </div>
    </MotionConfig>
  );
}

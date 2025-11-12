export default function Home() {
  const callToActions = [
    {
      label: "Facebook पेज को Follow करें",
      href: "https://www.facebook.com/shortbuzzbd",
      accent: "bg-pink-500/90",
    },
    {
      label: "Comments और Stitch करें",
      href: "#join-the-story",
      accent: "bg-indigo-500/90",
    },
    {
      label: "Post को Share करें",
      href: "https://www.facebook.com/share",
      accent: "bg-emerald-500/90",
    },
  ];

  const creativeBeats = [
    {
      title: "Daily Animation Loop",
      description:
        "हर सुबह Aarav आपके कमेंट्स पढ़ता है और सबसे दिलचस्प झलक को 30 सेकंड की micro-story में बदल देता है।",
      tone: "bg-purple-500/10",
    },
    {
      title: "Community Spotlight",
      description:
        "आपके स्टिच और रिएक्शन अगले एपिसोड की स्क्रिप्ट बनाते हैं - जितने ज़्यादा, उतनी ज़्यादा स्क्रीन टाइम!",
      tone: "bg-amber-400/10",
    },
    {
      title: "Creative Challenges",
      description:
        "साप्ताहिक थीम के साथ animation prompts unlock करें और Aarav के साथ मिलकर नई worlds रचिए।",
      tone: "bg-sky-400/10",
    },
  ];

  const tags = ["#AnimationStory", "#DailyStory", "#CreativeFun", "#ShortBuzzBD"];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-pink-500 blur-[120px]" />
        <div className="absolute bottom-0 left-10 h-64 w-64 rounded-full bg-indigo-500/70 blur-[120px]" />
        <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-emerald-400/70 blur-[130px]" />
      </div>

      <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-24 md:px-12 lg:px-20">
        <header className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium uppercase tracking-widest text-white/80">
              ShortBuzz BD | Animation Story
            </span>
            <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
              Creative Journey Animation
            </h1>
            <p className="text-lg leading-relaxed text-white/80">
              क्या आप भी मेरी तरह छोटी-छोटी एनिमेशन स्टोरी बनाना चाहते हैं? 🎨✨ तो
              चलिए, मेरे साथ इस क्रिएटिव जर्नी का हिस्सा बनिए! 👉 मेरे Facebook पेज
              को Follow करें, 💬 अच्छे Stitch और प्यारे Comments करें - क्योंकि मैं हर
              दिन आपके कमेंट्स और मज़ेदार वीडियोज़ पर आधारित एक नई स्टोरी बनाऊँगा! 😄
              ✨ जुड़े रहें, मज़ा आएगा! अपनी क्रिएटिविटी शेयर करें और इस पोस्ट को शेयर
              करना न भूलें! 💫
            </p>
            <div className="flex flex-wrap gap-3">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/20 px-4 py-1 text-sm text-white/70"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="relative flex w-full max-w-sm flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg">
            <div className="absolute -top-6 right-10 h-24 w-24 rounded-full bg-pink-500/60 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-28 w-28 rounded-full bg-indigo-500/40 blur-3xl" />
            <div className="relative space-y-4">
              <h2 className="text-xl font-semibold text-white">Meet Aarav</h2>
              <p className="text-sm text-white/80">
                उम्र 25 | slim build | creative, energetic, friendly
              </p>
              <div className="space-y-2 rounded-2xl bg-black/40 p-4">
                <p className="text-sm text-white/70">Appearance Snapshot</p>
                <ul className="space-y-1 text-sm text-white/80">
                  <li>• Medium brown skin with short black hair</li>
                  <li>• Warm brown eyes & slight beard</li>
                  <li>• Denim jacket + white tee signature look</li>
                  <li>• Friendly smile that pulls everyone in</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white/10 p-4 text-sm text-white/80">
                Aarav हर दिन आपकी creative spark से नई कहानी बनाता है। कमेंट करें,
                स्टिच करें और उसे अगली एनिमेटेड दुनिया तक पहुँचा दें।
              </div>
            </div>
          </div>
        </header>

        <section
          id="join-the-story"
          className="flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
        >
          <h2 className="text-2xl font-semibold text-white">
            Join the Creative Journey
          </h2>
          <p className="max-w-3xl text-base text-white/75">
            Aarav आपके feedback से अपनी storyboard book भरता है। अगले एपिसोड के
            लिए अपना आइडिया छोड़ें, और हम उसे कल की एनीमेटेड प्रस्तुति में बदल
            देंगे। तीन आसान कदम:
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {callToActions.map((cta) => (
              <a
                key={cta.label}
                href={cta.href}
                target={cta.href.startsWith("http") ? "_blank" : undefined}
                rel={cta.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group relative flex flex-col gap-3 rounded-2xl border border-white/15 bg-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/15"
              >
                <span
                  className={`relative inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white/80 ${cta.accent}`}
                >
                  Step
                </span>
                <p className="text-lg font-medium text-white">{cta.label}</p>
                <p className="text-sm text-white/70">
                  समुदाय के साथ जुड़ें और अपने आइडियाज़ को स्क्रीन पर देखें।
                </p>
                <span className="text-sm font-medium text-emerald-300 opacity-0 transition-opacity group-hover:opacity-100">
                  Let&apos;s create →
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-white">
                Daily Creative Beats
              </h3>
              <span className="text-sm text-emerald-300/80">
                Fresh drops every day | 8 PM BD Time
              </span>
            </div>
            <div className="space-y-4">
              {creativeBeats.map((beat) => (
                <div
                  key={beat.title}
                  className={`rounded-2xl border border-white/10 p-5 text-white/80 ${beat.tone}`}
                >
                  <p className="text-sm font-semibold uppercase tracking-widest text-white/70">
                    {beat.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {beat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-800/70 to-slate-900/80 p-8 backdrop-blur-xl">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-emerald-300">
                Story Teaser
              </p>
              <h4 className="mt-3 text-2xl font-semibold text-white">
                अगले एपिसोड की झलक
              </h4>
              <p className="mt-4 text-sm leading-relaxed text-white/75">
                Aarav को आज एक कमेंट मिलता है जिसमें लिखा है - &quot;किसी पुराने खिलौने
                को नई जान कैसे दें?&quot; उसका जवाब? A stop-motion adventure जहाँ दोस्ट
                की यादें एक खिलौने को फिर से जगा देती हैं। कल इसी टाइम पर देखना
                मत भूलिए!
              </p>
            </div>
            <div className="rounded-2xl border border-dashed border-emerald-400/40 p-5 text-sm text-white/75">
              <p className="font-semibold text-emerald-300">
                आपका कमेंट = अगली कहानी
              </p>
              <p className="mt-2">
                स्केचबुक खुली है। अब आपकी creative लाइन का इंतज़ार है।
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

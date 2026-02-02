'use client';

import { useState } from 'react';

const tips = [
  {
    emoji: '🛁',
    title: 'Warm Bath Time',
    description: 'A warm bath 30-60 minutes before bed helps lower body temperature afterward, signaling sleep time.',
    expanded: 'Keep it calm and not too playful. Add lavender bubbles for extra relaxation. About 15-20 minutes is perfect.',
  },
  {
    emoji: '📚',
    title: 'Bedtime Stories',
    description: 'Reading together creates a calming routine and special bonding time.',
    expanded: 'Choose calm, gentle stories (not exciting adventures). Let them pick 2-3 short books. Use a soft, slow voice.',
  },
  {
    emoji: '🌙',
    title: 'Dim the Lights',
    description: 'Start dimming lights 30 minutes before bed to trigger natural melatonin.',
    expanded: 'Use warm-toned nightlights instead of bright overheads. Avoid screens during this wind-down time.',
  },
  {
    emoji: '🧸',
    title: 'Comfort Object',
    description: 'A special stuffed animal or blanket provides security and consistency.',
    expanded: 'Let them choose one special friend for bed. This "lovey" helps them self-soothe if they wake at night.',
  },
  {
    emoji: '🎵',
    title: 'Soft Music or White Noise',
    description: 'Gentle sounds can mask household noises and create a sleep association.',
    expanded: 'Lullabies, nature sounds, or white noise machines work well. Keep volume low and consistent all night.',
  },
  {
    emoji: '⏰',
    title: 'Consistent Bedtime',
    description: 'Same time every night (even weekends) regulates their internal clock.',
    expanded: '5-year-olds need 10-13 hours of sleep. If they wake at 7am, bedtime should be 6:30-8pm.',
  },
  {
    emoji: '🥛',
    title: 'Light Snack',
    description: 'A small, healthy snack can prevent hunger from disrupting sleep.',
    expanded: 'Try warm milk, banana, or whole grain crackers with cheese. Avoid sugar and big meals close to bedtime.',
  },
  {
    emoji: '💬',
    title: 'Talk About the Day',
    description: 'A few minutes discussing their day helps process emotions before sleep.',
    expanded: 'Ask about one happy thing that happened. Address any worries calmly. Keep it brief and positive.',
  },
  {
    emoji: '🌡️',
    title: 'Cool, Dark Room',
    description: 'Ideal sleep temperature is 65-70°F (18-21°C) with minimal light.',
    expanded: 'Use blackout curtains if needed. Layer blankets so they can adjust. Check they\'re not too hot or cold.',
  },
  {
    emoji: '🚫',
    title: 'Limit Screens',
    description: 'No tablets, TV, or phones for at least 1 hour before bed.',
    expanded: 'Blue light suppresses melatonin. Exciting content keeps their brain active. Replace with calm activities.',
  },
  {
    emoji: '🫂',
    title: 'Goodnight Ritual',
    description: 'A special saying, song, or sequence of hugs and kisses.',
    expanded: '"I love you, sleep tight, see you in the morning light" - predictable endings feel safe and complete.',
  },
  {
    emoji: '😴',
    title: 'Stay Calm with Stalling',
    description: 'Kids often ask for "one more" - set clear, gentle boundaries.',
    expanded: 'Build in one extra hug/water/potty to the routine. Then calmly repeat "It\'s sleep time now" without engaging.',
  },
];

const routineSteps = [
  { time: '30 min before', task: 'Bath time 🛁', done: false },
  { time: '20 min before', task: 'Pajamas & brush teeth 🪥', done: false },
  { time: '15 min before', task: 'Storytime 📚', done: false },
  { time: '5 min before', task: 'Dim lights, soft music 🌙', done: false },
  { time: 'Bedtime', task: 'Hugs, kisses, goodnight 💤', done: false },
];

export default function Home() {
  const [expandedTip, setExpandedTip] = useState<number | null>(null);
  const [checklist, setChecklist] = useState(routineSteps.map(s => ({ ...s })));

  const toggleCheck = (index: number) => {
    setChecklist(prev => prev.map((item, i) => 
      i === index ? { ...item, done: !item.done } : item
    ));
  };

  const resetChecklist = () => {
    setChecklist(routineSteps.map(s => ({ ...s, done: false })));
  };

  return (
    <main className="min-h-screen px-4 py-8 md:px-8 relative overflow-hidden">
      {/* Stars background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="star animate-twinkle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              width: `${2 + Math.random() * 3}px`,
              height: `${2 + Math.random() * 3}px`,
            }}
          />
        ))}
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="text-6xl mb-4 animate-float">🌙</div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Sleepy Tips
          </h1>
          <p className="text-purple-200 text-lg">
            Gentle ways to help your 5-year-old drift off to dreamland ✨
          </p>
        </header>

        {/* Bedtime Routine Checklist */}
        <section className="mb-12 bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-white flex items-center gap-2">
              <span>📋</span> Tonight's Routine
            </h2>
            <button
              onClick={resetChecklist}
              className="text-sm text-purple-300 hover:text-white transition"
            >
              Reset
            </button>
          </div>
          <div className="space-y-3">
            {checklist.map((step, index) => (
              <button
                key={index}
                onClick={() => toggleCheck(index)}
                className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
                  step.done 
                    ? 'bg-green-500/20 border-green-500/30' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                } border`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  step.done 
                    ? 'bg-green-500 border-green-500' 
                    : 'border-purple-300'
                }`}>
                  {step.done && <span className="text-white text-sm">✓</span>}
                </div>
                <span className="text-purple-300 text-sm w-24 text-left">{step.time}</span>
                <span className={`flex-1 text-left ${step.done ? 'text-green-300 line-through' : 'text-white'}`}>
                  {step.task}
                </span>
              </button>
            ))}
          </div>
          {checklist.every(s => s.done) && (
            <div className="mt-4 text-center text-green-300 animate-pulse">
              🎉 All done! Sweet dreams await!
            </div>
          )}
        </section>

        {/* Tips Grid */}
        <section>
          <h2 className="text-2xl font-semibold text-white mb-6 flex items-center gap-2">
            <span>💡</span> Sleep Tips
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {tips.map((tip, index) => (
              <div
                key={index}
                className={`bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 cursor-pointer transition-all hover:bg-white/15 ${
                  expandedTip === index ? 'ring-2 ring-purple-400' : ''
                }`}
                onClick={() => setExpandedTip(expandedTip === index ? null : index)}
              >
                <div className="flex items-start gap-4">
                  <span className="text-3xl">{tip.emoji}</span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white mb-1">{tip.title}</h3>
                    <p className="text-purple-200 text-sm">{tip.description}</p>
                    {expandedTip === index && (
                      <p className="mt-3 text-purple-100 text-sm bg-white/10 rounded-lg p-3">
                        💫 {tip.expanded}
                      </p>
                    )}
                  </div>
                  <span className="text-purple-300 text-sm">
                    {expandedTip === index ? '▲' : '▼'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 text-center text-purple-300/60 text-sm">
          <p>Made with 💜 for tired parents everywhere</p>
          <p className="mt-1">Sweet dreams! 🌟</p>
        </footer>
      </div>
    </main>
  );
}

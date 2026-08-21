import React, { useState } from 'react';

const questions = [
  {
    id: 'adversary',
    question: '1. Who is your primary threat adversary?',
    options: [
      { label: 'Mass Surveillance & Ad-Tech Data Brokers', tier: 'Tier 1', points: 1 },
      { label: 'Physical Thief / Casual Device Forensics', tier: 'Tier 2', points: 2 },
      { label: 'Law Enforcement / Border Inspection / Target Forensics', tier: 'Tier 3', points: 3 },
      { label: 'State-Level Intelligence Agency / Zero-Day Exploit Vendors', tier: 'Tier 4', points: 4 },
    ]
  },
  {
    id: 'google',
    question: '2. What level of Google compatibility do you require?',
    options: [
      { label: 'Need Banking, Google Maps, & FCM Push (Unprivileged)', choice: 'sandboxed', points: 1 },
      { label: 'Open-Source Stubs Only (microG)', choice: 'microg', points: 2 },
      { label: 'Zero Google Code or Services (Pure AOSP / Linux)', choice: 'degoogled', points: 3 },
    ]
  },
  {
    id: 'physical',
    question: '3. What is your physical hardware requirement?',
    options: [
      { label: 'Flagship Speed & 7-Year Updates (Google Pixel)', choice: 'pixel', points: 1 },
      { label: 'Modular Repairability & Removable Battery (Fairphone/SHIFT)', choice: 'fairphone', points: 2 },
      { label: 'Physical Hardware Circuit Kill Switches (Librem 5)', choice: 'librem', points: 4 },
    ]
  }
];

export default function ThreatModelQuiz() {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (qId, option) => {
    setAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const calculateResult = () => {
    const adversaryPoints = answers.adversary?.points || 1;
    const physicalChoice = answers.physical?.choice || 'pixel';

    if (adversaryPoints >= 3 || physicalChoice === 'pixel') {
      return {
        title: 'Hardened GrapheneOS Hardware Recommendation (Pixel 8a / Pixel 9 Pro)',
        os: 'GrapheneOS',
        recommendedDevices: 'Google Pixel 8a, Pixel 9, Pixel 9 Pro',
        reasoning: 'Your threat profile requires hardware-backed Titan M2 rate-limiting, custom AVB key bootloader relocking, ARM Memory Tagging Extensions (MTE), and monthly security patches.'
      };
    } else if (physicalChoice === 'fairphone') {
      return {
        title: 'Repairable De-Googled Recommendation (Fairphone 5 + CalyxOS)',
        os: 'CalyxOS',
        recommendedDevices: 'Fairphone 5, Fairphone 4',
        reasoning: 'Your priority is physical repairability and sustainable hardware running CalyxOS with microG or de-Googled builds.'
      };
    } else {
      return {
        title: 'Physical Circuit Isolation Recommendation (Librem 5 / PinePhone Pro)',
        os: 'PureOS / Mobile Linux',
        recommendedDevices: 'Purism Librem 5, PinePhone Pro',
        reasoning: 'You require physical circuit breaker switches for cameras, microphone, and cellular modem.'
      };
    }
  };

  const result = submitted ? calculateResult() : null;

  return (
    <div className="bg-slate-800 border border-slate-700 p-6 cut-corner font-mono text-xs text-slate-100">
      <div className="mb-6 border-b border-slate-700 pb-4">
        <span className="text-sky-400 font-display font-bold text-sm block mb-1">INTERACTIVE DIAGNOSTIC</span>
        <h3 className="text-xl font-display font-bold text-slate-50">Interactive Threat Model Quiz</h3>
        <p className="text-slate-400 text-xs mt-1">Answer 3 questions to calculate your optimal device and OS security profile.</p>
      </div>

      {!submitted ? (
        <div className="space-y-6">
          {questions.map((q) => (
            <div key={q.id} className="bg-slate-950 p-4 border border-slate-700">
              <h4 className="font-display font-bold text-slate-100 text-sm mb-3">{q.question}</h4>
              <div className="space-y-2">
                {q.options.map((opt, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-sky-400">
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id]?.label === opt.label}
                      onChange={() => handleSelect(q.id, opt)}
                      className="accent-sky-400"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          <button
            onClick={() => setSubmitted(true)}
            disabled={Object.keys(answers).length < 3}
            className="w-full bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-slate-950 font-display font-bold text-xs py-3 transition-colors cut-corner-sm cursor-pointer"
          >
            Calculate Security Profile →
          </button>
        </div>
      ) : (
        <div className="bg-slate-950 p-6 border border-sky-500/50 cut-corner-sm">
          <div className="text-amber-400 text-xs uppercase font-bold tracking-wider mb-2">[QUIZ DIAGNOSTIC RESULT]</div>
          <h4 className="text-lg font-display font-bold text-slate-50 mb-2">{result.title}</h4>
          <p className="text-slate-300 leading-relaxed mb-4">{result.reasoning}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-900 p-4 border border-slate-800 text-xs mb-6">
            <div>
              <span class="text-slate-400 block text-[10px]">RECOMMENDED OS</span>
              <strong className="text-sky-400 text-sm font-display">{result.os}</strong>
            </div>
            <div>
              <span class="text-slate-400 block text-[10px]">RECOMMENDED HARDWARE</span>
              <strong className="text-slate-100 text-sm font-display">{result.recommendedDevices}</strong>
            </div>
          </div>

          <button
            onClick={() => { setSubmitted(false); setAnswers({}); }}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono px-4 py-2 border border-slate-700 transition-colors"
          >
            ← Reset Quiz
          </button>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';

interface Question {
  id: string;
  title: string;
  subtitle: string;
  options: {
    label: string;
    description: string;
    score: {
      graphene: number;
      calyx: number;
      eos: number;
      stock: number;
    };
    reqMte?: boolean;
    reqCustomKeys?: boolean;
  }[];
}

const questions: Question[] = [
  {
    id: 'adversary',
    title: '1. What is your primary threat model or adversary profile?',
    subtitle: 'Be honest about who you are defending against. Over-specifying threat models introduces unnecessary friction.',
    options: [
      {
        label: 'Mass Surveillance & Data Harvesting',
        description: 'Commercial ad networks, ISP tracking, location brokers, and default telemetry.',
        score: { graphene: 3, calyx: 3, eos: 2, stock: 0 }
      },
      {
        label: 'Physical Access & Evil-Maid Attacks',
        description: 'Customs inspections, phone seizure, stalkerware, or local forensic extraction tools (Cellebrite/MSAB).',
        score: { graphene: 5, calyx: 3, eos: 1, stock: 0 },
        reqCustomKeys: true
      },
      {
        label: 'Targeted Zero-Day Exploitation',
        description: 'High-value target facing state-sponsored remote exploits (e.g. Pegasus, Cytrox, baseband RCEs).',
        score: { graphene: 5, calyx: 1, eos: 0, stock: 0 },
        reqMte: true,
        reqCustomKeys: true
      },
      {
        label: 'De-Googling & Digital Autonomy',
        description: 'Desire total detachment from Big Tech while maintaining day-to-day app utility.',
        score: { graphene: 3, calyx: 4, eos: 5, stock: 0 }
      }
    ]
  },
  {
    id: 'compatibility',
    title: '2. What are your app ecosystem requirements?',
    subtitle: 'Certain security hardening techniques break app compatibility.',
    options: [
      {
        label: 'Strict App Compatibility (Banking, Rideshare, NFC Pay)',
        description: 'Need Google Play Services sandboxed with Play Integrity API fallback where possible.',
        score: { graphene: 5, calyx: 2, eos: 1, stock: 1 }
      },
      {
        label: 'Moderate App Compatibility (microG / Open Source focus)',
        description: 'Willing to use microG signature spoofing for push notifications without official Google services.',
        score: { graphene: 2, calyx: 5, eos: 4, stock: 0 }
      },
      {
        label: 'Zero Google Code / F-Droid & Accompanying APKs Only',
        description: 'Strict open source software stack. No proprietary Google binaries or IPC layers.',
        score: { graphene: 4, calyx: 4, eos: 5, stock: 0 }
      }
    ]
  },
  {
    id: 'hardware',
    title: '3. What hardware & lifecycle priority matters most to you?',
    subtitle: 'Hardware security modules and vendor driver support dictate real-world lifetime.',
    options: [
      {
        label: 'Maximum Security Hardening (Titan M2 + ARMv9 MTE)',
        description: 'Require hardware secure element attestation and memory safety hardware protection.',
        score: { graphene: 5, calyx: 2, eos: 0, stock: 0 },
        reqMte: true
      },
      {
        label: 'Longest Official Support Horizon (7 Years)',
        description: 'Guaranteed firmware and vendor BSP patches through 2031+.',
        score: { graphene: 5, calyx: 3, eos: 2, stock: 1 }
      },
      {
        label: 'Modular Repairability & Sustainable Hardware',
        description: 'User-replaceable battery, modular camera units, and fair sourcing.',
        score: { graphene: 0, calyx: 3, eos: 5, stock: 0 }
      }
    ]
  }
];

export default function ThreatModelQuiz() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (optionIndex: number) => {
    const nextAnswers = [...answers];
    nextAnswers[currentStep] = optionIndex;
    setAnswers(nextAnswers);
  };

  const nextQuestion = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setSubmitted(true);
    }
  };

  const prevQuestion = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers([]);
    setSubmitted(false);
  };

  // Calculate recommendation
  let grapheneScore = 0;
  let calyxScore = 0;
  let eosScore = 0;
  let requireMte = false;

  answers.forEach((ansIndex, qIndex) => {
    if (ansIndex !== undefined && questions[qIndex]) {
      const opt = questions[qIndex].options[ansIndex];
      grapheneScore += opt.score.graphene;
      calyxScore += opt.score.calyx;
      eosScore += opt.score.eos;
      if (opt.reqMte) requireMte = true;
    }
  });

  return (
    <div className="w-full bg-[#111827] border border-slate-800 rounded-lg p-6 sm:p-8 my-8 text-slate-100">

      {!submitted ? (
        <div>
          {/* Progress bar */}
          <div className="flex items-center justify-between font-mono text-xs text-slate-400 mb-6">
            <span>QUESTION {currentStep + 1} OF {questions.length}</span>
            <span>{Math.round(((currentStep + 1) / questions.length) * 100)}% COMPLETE</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mb-8 overflow-hidden">
            <div
              className="bg-emerald-400 h-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          <h3 className="text-xl font-bold font-display text-white mb-2">
            {questions[currentStep].title}
          </h3>
          <p className="text-sm text-slate-400 mb-6">
            {questions[currentStep].subtitle}
          </p>

          <div className="space-y-3 mb-8">
            {questions[currentStep].options.map((opt, idx) => {
              const isSelected = answers[currentStep] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left p-4 rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-slate-800/90 border-emerald-500 text-white shadow-sm'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 font-mono text-xs ${
                      isSelected ? 'border-emerald-400 bg-emerald-500/20 text-emerald-400' : 'border-slate-600'
                    }`}>
                      {isSelected ? '✓' : String.fromCharCode(65 + idx)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-slate-100">{opt.label}</div>
                      <div className="text-xs text-slate-400 mt-1">{opt.description}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-800 font-mono text-xs">
            <button
              type="button"
              onClick={prevQuestion}
              disabled={currentStep === 0}
              className="px-4 py-2 rounded bg-slate-800 border border-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed hover:text-white"
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={nextQuestion}
              disabled={answers[currentStep] === undefined}
              className="px-5 py-2 rounded bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              {currentStep === questions.length - 1 ? 'Analyze Threat Profile →' : 'Next Question →'}
            </button>
          </div>
        </div>
      ) : (
        /* Results View */
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="badge-verified px-2 py-0.5 text-[11px] rounded uppercase tracking-wider">Analysis Complete</span>
              <h3 className="text-2xl font-bold font-display text-white mt-1">Recommended Mobile Security Setup</h3>
            </div>
            <button
              type="button"
              onClick={resetQuiz}
              className="px-3 py-1.5 text-xs font-mono bg-slate-800 border border-slate-700 text-slate-300 rounded hover:text-white"
            >
              Restart Quiz
            </button>
          </div>

          {/* Winning System */}
          <div className="p-6 bg-slate-900 border border-emerald-500/30 rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">Primary OS Recommendation</span>
              <span className="text-xs font-mono text-slate-400">Match Confidence: High</span>
            </div>

            {grapheneScore >= calyxScore && grapheneScore >= eosScore ? (
              <div>
                <h4 className="text-xl font-bold text-white font-mono">GrapheneOS + Pixel Hardware (Pixel 9 Pro / Pixel 8a)</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Your threat profile requires strict hardware attestation, custom root-of-trust bootloader locking, hardened memory allocation (hardened_malloc), and sandboxed Play Services IPC isolation.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-2 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">RECOMMENDED DEVICE</span>
                    <a href="/devices/pixel-9-pro" className="text-sky-400 font-bold hover:underline">Pixel 9 Pro</a>
                  </div>
                  <div className="p-2 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">KEY HARDWARE FEATURE</span>
                    <span className="text-emerald-300 font-bold">{requireMte ? 'ARMv9 MTE Support' : 'Titan M2 Module'}</span>
                  </div>
                  <div className="p-2 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">OS TYPE</span>
                    <span className="text-slate-200">Hardened Android</span>
                  </div>
                </div>
              </div>
            ) : calyxScore >= eosScore ? (
              <div>
                <h4 className="text-xl font-bold text-white font-mono">CalyxOS + Pixel 8a / Fairphone 5</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Your threat profile prioritizes user-friendly de-Googling with microG signature spoofing and bootloader locking on compatible devices.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-2 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">RECOMMENDED DEVICE</span>
                    <a href="/devices/pixel-8a" className="text-sky-400 font-bold hover:underline">Pixel 8a</a>
                  </div>
                  <div className="p-2 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">KEY OS FEATURE</span>
                    <span className="text-amber-300 font-bold">microG + Datura Firewall</span>
                  </div>
                  <div className="p-2 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">OS TYPE</span>
                    <span className="text-slate-200">De-Googled AOSP</span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <h4 className="text-xl font-bold text-white font-mono">/e/OS + Fairphone 5 / Sustainable Modular Hardware</h4>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  Your primary motivation is digital autonomy and repairability over zero-day memory hardening or hardware attestation.
                </p>
                <div className="mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-2 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">RECOMMENDED DEVICE</span>
                    <a href="/devices/fairphone-5" className="text-sky-400 font-bold hover:underline">Fairphone 5</a>
                  </div>
                  <div className="p-2 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">KEY ADVANTAGE</span>
                    <span className="text-emerald-300 font-bold">User Modular Repair</span>
                  </div>
                  <div className="p-2 bg-slate-800/80 rounded border border-slate-700">
                    <span className="text-slate-400 block text-[10px]">OS TYPE</span>
                    <span className="text-slate-200">De-Googled Fork</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Critical Reality Check / What This Setup Does NOT Defeat */}
          <div className="p-5 bg-amber-950/20 border border-amber-500/30 rounded-lg font-mono text-xs space-y-2">
            <span className="text-amber-400 font-bold flex items-center gap-1">
              <span>⚠️</span> SCEPTIC'S REALITY CHECK: WHAT THIS SETUP DOES NOT DEFEAT
            </span>
            <ul className="list-disc list-inside text-slate-300 space-y-1 text-[11px] leading-relaxed">
              <li><strong>Cellular Network Triangulation:</strong> Connecting to LTE/5G towers exposes IMSI and tower location regardless of OS.</li>
              <li><strong>Baseband RCEs:</strong> Cellular radio basebands execute closed-source firmware below the OS layer.</li>
              <li><strong>User-Side Social Engineering:</strong> Phishing and credential theft bypass hardware attestation completely.</li>
            </ul>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs">
            <a href="/concepts/threat-modelling" className="px-4 py-2 bg-slate-800 border border-slate-700 text-sky-400 hover:text-sky-300 rounded">
              Read Threat Modelling Guide →
            </a>
            <a href="/tools/compatibility-checker" className="px-4 py-2 bg-slate-800 border border-slate-700 text-slate-300 hover:text-white rounded">
              Check Hardware Feature Matrix →
            </a>
          </div>

        </div>
      )}

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, AlertCircle, ChevronRight, GripVertical, Info, RefreshCw } from 'lucide-react';

// --- Slide 1 Component ---
function Slide1({ onNext }: { onNext: () => void }) {
  const [tip1Open, setTip1Open] = useState(false);
  const [tip2Open, setTip2Open] = useState(false);

  const canProceed = tip1Open && tip2Open;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-800">Sorting and Bias</h2>
      <div className="space-y-4 text-lg text-slate-700">
        <p>
          Sometimes we sort things based on biased assumptions about what logically fits together.
        </p>
        <p>
          But beware of assuming another way doesn't make sense.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        {/* Tip 1 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <button
            onClick={() => setTip1Open(true)}
            className={`w-full text-left font-semibold text-xl flex items-center justify-between ${tip1Open ? 'text-indigo-600' : 'text-slate-700'}`}
          >
            <span>Tip 1: Pause and think</span>
            <Info className={tip1Open ? 'text-indigo-600' : 'text-slate-400'} />
          </button>
          <AnimatePresence>
            {tip1Open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 text-slate-600 space-y-2 overflow-hidden"
              >
                <p className="font-medium text-slate-800">Apply your CQ Knowledge:</p>
                <p>Avoid the risks of System 1 thinking</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Tip 2 */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
          <button
            onClick={() => setTip2Open(true)}
            className={`w-full text-left font-semibold text-xl flex items-center justify-between ${tip2Open ? 'text-indigo-600' : 'text-slate-700'}`}
          >
            <span>Tip 2: Apply System 2 thinking</span>
            <Info className={tip2Open ? 'text-indigo-600' : 'text-slate-400'} />
          </button>
          <AnimatePresence>
            {tip2Open && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="mt-4 text-slate-600 space-y-2 overflow-hidden"
              >
                <p className="font-medium text-slate-800">When sorting people:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Reflect on the criteria you use to create categories</li>
                  <li>Consider multiple approaches</li>
                  <li>Make sure you can explain your rationale</li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {canProceed && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 p-6 bg-indigo-50 border border-indigo-100 rounded-2xl"
          >
            <p className="text-xl text-indigo-900 font-medium">
              This leads us to one of the most important forms of bias you need to be able to identify—<strong>affinity bias</strong>.
            </p>
            <div className="mt-6 flex justify-end">
              <button onClick={onNext} className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                Next <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Slide 2 Component ---
interface Choice {
  id: string;
  text: string;
  isCorrect: boolean;
  source?: string;
}

const initialChoices: Choice[] = [
  { id: '1', text: 'As a male, I prefer a male teacher.', isCorrect: true },
  { id: '2', text: 'They remind me of myself at that age.', isCorrect: true },
  { id: '3', text: 'I don’t know them but we attend the same church so I’m sure they would do a good job.', isCorrect: true },
  { id: '4', text: 'He says a lot of negative things, so I would never trust him.', isCorrect: false },
];

function Slide2({ onNext }: { onNext: () => void }) {
  const [available, setAvailable] = useState<Choice[]>(initialChoices);
  const [dropped, setDropped] = useState<Choice[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleDragStart = (e: React.DragEvent, item: Choice, source: string) => {
    e.dataTransfer.setData('application/json', JSON.stringify({ ...item, source }));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDropZone = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const data = e.dataTransfer.getData('application/json');
    if (!data) return;
    const itemData = JSON.parse(data);
    if (itemData.source === 'available') {
      setAvailable(prev => prev.filter(i => i.id !== itemData.id));
      setDropped(prev => [...prev, itemData]);
    }
  };

  const handleDropAvailable = (e: React.DragEvent) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('application/json');
    if (!data) return;
    const itemData = JSON.parse(data);
    if (itemData.source === 'dropped') {
      setDropped(prev => prev.filter(i => i.id !== itemData.id));
      setAvailable(prev => [...prev, itemData]);
    }
  };

  const droppedCorrect = dropped.filter(i => i.isCorrect).length;
  const droppedIncorrect = dropped.filter(i => !i.isCorrect).length;

  let feedback = "Drag correct choices into the Examples area.";
  let feedbackType = "default";
  let isSuccess = false;

  if (dropped.length > 0) {
    if (droppedIncorrect > 0) {
      feedback = "There are better answers. Not trusting a person because that person said a lot of negative things is not an Affinity Bias. It is the Horns Effect Bias which we will talk about later.";
      feedbackType = "error";
    } else if (droppedCorrect === 3) {
      feedback = "Good job! Those are all examples of affinity bias.";
      feedbackType = "success";
      isSuccess = true;
    } else {
      feedback = "You are getting close. There are other examples of affinity bias.";
      feedbackType = "warning";
    }
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-800">Affinity Bias</h2>
      <div className="space-y-4 text-lg text-slate-700">
        <p>
          Affinity Bias is at the core of who we trust or who we perceive to be on our "team" or a member of our group.
        </p>
        <p className="font-medium text-slate-900">
          Which of the following are examples of affinity bias? Drag correct choices into the Examples area.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mt-8">
        {/* Available Choices */}
        <div
          className="bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200 min-h-[400px] flex flex-col"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDropAvailable}
        >
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Choices</h3>
          <div className="space-y-3 flex-1">
            <AnimatePresence>
              {available.map(item => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  draggable
                  onDragStart={(e: any) => handleDragStart(e, item, 'available')}
                  className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 cursor-grab active:cursor-grabbing flex items-start gap-3 hover:border-indigo-300 hover:shadow-md transition-all"
                >
                  <GripVertical className="text-slate-400 shrink-0 mt-0.5" size={20} />
                  <span className="text-slate-700 font-medium">{item.text}</span>
                </motion.div>
              ))}
            </AnimatePresence>
            {available.length === 0 && (
              <div className="h-full flex items-center justify-center">
                <p className="text-slate-400 italic">No more choices</p>
              </div>
            )}
          </div>
        </div>

        {/* Drop Zone */}
        <div className="flex flex-col">
          <div
            className={`flex-1 p-8 border-4 flex flex-col items-center justify-center transition-all duration-300 ${
              isDraggingOver ? 'border-indigo-400 bg-indigo-50 scale-[1.02]' : 'border-slate-200 bg-white'
            } ${dropped.length > 0 ? 'rounded-[2.5rem]' : 'rounded-full aspect-square'}`}
            onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true); }}
            onDragLeave={() => setIsDraggingOver(false)}
            onDrop={handleDropZone}
          >
            {dropped.length === 0 ? (
              <div className="text-center pointer-events-none">
                <h3 className="text-2xl font-bold text-slate-300 mb-2">Examples of<br/>Affinity Bias</h3>
                <p className="text-slate-400">Drop items here</p>
              </div>
            ) : (
              <div className="w-full h-full flex flex-col">
                <h3 className="text-xl font-bold text-slate-700 mb-6 text-center">Examples of Affinity Bias</h3>
                <div className="space-y-3 w-full flex-1">
                  <AnimatePresence>
                    {dropped.map(item => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        draggable
                        onDragStart={(e: any) => handleDragStart(e, item, 'dropped')}
                        className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 cursor-grab active:cursor-grabbing flex items-start gap-3 hover:border-indigo-300 transition-all"
                      >
                        <GripVertical className="text-slate-400 shrink-0 mt-0.5" size={20} />
                        <span className="text-slate-700 font-medium">{item.text}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>

          {/* Feedback */}
          <motion.div
            key={feedback}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-6 p-5 rounded-2xl border ${
              feedbackType === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800' :
              feedbackType === 'error' ? 'bg-rose-50 border-rose-200 text-rose-800' :
              feedbackType === 'warning' ? 'bg-amber-50 border-amber-200 text-amber-800' :
              'bg-slate-50 border-slate-200 text-slate-600'
            }`}
          >
            <div className="flex items-start gap-3">
              {feedbackType === 'success' && <CheckCircle2 className="shrink-0 mt-0.5" size={24} />}
              {feedbackType === 'error' && <AlertCircle className="shrink-0 mt-0.5" size={24} />}
              {feedbackType === 'warning' && <Info className="shrink-0 mt-0.5" size={24} />}
              {feedbackType === 'default' && <Info className="shrink-0 mt-0.5" size={24} />}
              <p className="font-medium text-lg">{feedback}</p>
            </div>
          </motion.div>

          {isSuccess && (
            <div className="mt-6 flex justify-end">
              <button onClick={onNext} className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm">
                Next <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// --- Slide 3 Component ---
const biasOptions = [
  'Affinity Bias',
  'Confirmation Bias',
  'Conformity Bias',
  'Horns Effect Bias'
];

function Slide3({ onComplete }: { onComplete: () => void }) {
  const [selected, setSelected] = useState<string | null>(null);

  let feedback = "";
  let isSuccess = false;
  if (selected === 'Affinity Bias') {
    feedback = "Correct! Yes, this is an example of affinity bias where we are attracted to someone who is similar to ourselves.";
    isSuccess = true;
  } else if (selected) {
    feedback = "Try again. There is a better answer.";
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-slate-800">James' Story 1</h2>

      <div className="flex flex-col md:flex-row gap-10">
        <div className="flex-1 space-y-6">
          <p className="text-xl text-slate-800 font-medium">
            He was assigned to your team six months ago. But you really like him.
          </p>
          <ul className="list-disc pl-6 space-y-3 text-lg text-slate-700">
            <li>He's a lot like you and always on time and comes across as committed and disciplined</li>
            <li>The other members of the team feel a little challenged by his ideas. You, however, think a little disruption can be good.</li>
            <li>James volunteered to finish up a report so others on the team could go home and rest</li>
            <li>You think he will soon be ready to take the lead on a few cases</li>
          </ul>
        </div>
        <div className="w-full md:w-72 shrink-0">
          <img
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400&h=400"
            alt="James"
            className="w-full rounded-2xl shadow-lg object-cover aspect-square border border-slate-200"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      <div className="mt-10 pt-8 border-t border-slate-200">
        <p className="text-xl font-bold text-slate-800 mb-6">
          Which of the following BEST describes the type of bias illustrated in this James story?
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {biasOptions.map(option => (
            <button
              key={option}
              onClick={() => setSelected(option)}
              className={`p-5 rounded-2xl border-2 text-left transition-all ${
                selected === option
                  ? option === 'Affinity Bias'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm'
                    : 'border-rose-500 bg-rose-50 text-rose-900 shadow-sm'
                  : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-700'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  selected === option ? (option === 'Affinity Bias' ? 'border-emerald-500' : 'border-rose-500') : 'border-slate-300'
                }`}>
                  {selected === option && <div className={`w-3 h-3 rounded-full ${option === 'Affinity Bias' ? 'bg-emerald-500' : 'bg-rose-500'}`} />}
                </div>
                <span className="font-semibold text-lg">{option}</span>
              </div>
            </button>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className={`mt-8 p-5 rounded-2xl border flex items-start gap-3 ${
                isSuccess ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
              }`}
            >
              {isSuccess ? <CheckCircle2 className="shrink-0 mt-0.5" size={24} /> : <AlertCircle className="shrink-0 mt-0.5" size={24} />}
              <p className="font-medium text-lg">{feedback}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {isSuccess && (
          <div className="mt-8 flex justify-end">
            <button onClick={onComplete} className="flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-md">
              Complete Module <CheckCircle2 size={24} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// --- Main App Component ---
export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 3;

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(c => c + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleComplete = () => {
    setCurrentSlide(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8 font-sans text-slate-900">
      <div className="max-w-5xl mx-auto">
        {/* Header & Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Understanding Affinity Bias</h1>
            {currentSlide > 0 && (
              <button 
                onClick={() => { setCurrentSlide(0); window.scrollTo({ top: 0 }); }}
                className="text-sm font-medium text-slate-500 hover:text-indigo-600 flex items-center gap-1 transition-colors"
              >
                <RefreshCw size={16} /> Restart
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            {[...Array(totalSlides)].map((_, i) => (
              <div key={i} className="flex-1 h-2.5 rounded-full bg-slate-200 overflow-hidden">
                <motion.div
                  className="h-full bg-indigo-600"
                  initial={{ width: i < currentSlide ? '100%' : '0%' }}
                  animate={{ width: i <= currentSlide ? '100%' : '0%' }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                />
              </div>
            ))}
          </div>
          <p className="text-sm text-slate-500 mt-3 font-semibold uppercase tracking-wider">Step {currentSlide + 1} of {totalSlides}</p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-12 overflow-hidden min-h-[600px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {currentSlide === 0 && <Slide1 onNext={handleNext} />}
              {currentSlide === 1 && <Slide2 onNext={handleNext} />}
              {currentSlide === 2 && <Slide3 onComplete={handleComplete} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

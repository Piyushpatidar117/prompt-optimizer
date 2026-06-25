import { useMemo, useRef, useState } from 'react';
import { Clipboard, Loader2, MoreHorizontal, SendHorizontal, Sparkles } from 'lucide-react';
import { detectIntent } from '../engine/intentDetection';
import { generateAnswerWithGemini, refinePromptWithGemini, savePromptToHistory } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const modes = ['Primer', 'Strategic'];

const modeCopy = {
  Primer: 'Fast, clear, and beginner-friendly.',
  Strategic: 'Deeper context, constraints, and execution detail.'
};

function buildOptimizationRequest(prompt, mode) {
  const intent = detectIntent(prompt);
  const primerRules =
    'Make the prompt concise, direct, and easy to answer. Preserve the user intent and add only the context needed for a high-quality response.';
  const strategicRules =
    'Make the prompt comprehensive and outcome-driven. Add role, context, success criteria, constraints, assumptions to verify, and a clean output format.';

  return `Mode: ${mode}
Intent: ${intent}

Original prompt:
${prompt}

Optimization rules:
${mode === 'Primer' ? primerRules : strategicRules}

Return only the optimized prompt.`;
}

function PromptOptimizerPage() {
  const [prompt, setPrompt] = useState('');
  const [mode, setMode] = useState('Primer');
  const [optimizedPrompt, setOptimizedPrompt] = useState('');
  const [finalAnswer, setFinalAnswer] = useState('');
  const [step, setStep] = useState('idle');
  const [error, setError] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const textareaRef = useRef(null);

  const trimmedPrompt = useMemo(() => prompt.trim(), [prompt]);
  const hasStarted = step !== 'idle' || Boolean(optimizedPrompt) || Boolean(finalAnswer) || Boolean(error);
  const isWorking = step === 'optimizing' || step === 'generating';
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const handlePromptChange = (event) => {
    setPrompt(event.target.value);
    // Auto-expand textarea
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 400) + 'px';
    }
  };

  const handleGenerate = async () => {
    if (!trimmedPrompt || isWorking) return;

    // If the user is not authenticated, redirect to login before generating
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setError('');
    setOptimizedPrompt('');
    setFinalAnswer('');
    setStep('optimizing');

    try {
      const optimizationRequest = buildOptimizationRequest(trimmedPrompt, mode);
      const optimized = await refinePromptWithGemini(optimizationRequest);
      setOptimizedPrompt(optimized);
      setStep('generating');

      const answer = await generateAnswerWithGemini(optimized);
      setFinalAnswer(answer);
      setStep('complete');

      // Save to history
      if (user?.id) {
        try {
          await savePromptToHistory(user.id, trimmedPrompt, optimized, answer, mode);
        } catch (historyErr) {
          console.error('Failed to save history:', historyErr);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to optimize and generate.');
      setStep('complete');
    }
  };

  const handleCopy = async (value) => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
  };

  const handleSelectHistory = (historyItem) => {
    setPrompt(historyItem.prompt);
    setMode(historyItem.mode);
    setOptimizedPrompt(historyItem.optimizedPrompt);
    setFinalAnswer(historyItem.finalAnswer);
    setStep('complete');
    setError('');
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-[calc(100vh-11rem)] w-full">
      {/* Sidebar */}
      <Sidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        userId={user?.id || null}
        onSelectHistory={handleSelectHistory}
      />

      {!sidebarOpen && (
        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="fixed left-4 top-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-700 bg-[#0d0d0d]/90 text-gray-300 shadow-lg transition duration-300 ease-in-out hover:bg-gray-800 hover:text-white"
          title="Open sidebar"
        >
          <MoreHorizontal className="h-5 w-5" />
        </button>
      )}

      {/* Main content */}
      <section className="flex flex-1 flex-col">
        {/* Top section with heading and results */}
        <div className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-5xl px-1 py-6 sm:px-4">
            {!hasStarted && (
              <div className="mx-auto w-full max-w-3xl text-center">
                <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-700 bg-[#1a1a1a] shadow-sm">
                  <Sparkles className="h-5 w-5 text-blue-400" />
                </div>
                <p className="text-sm font-medium text-gray-400">Prompt Optimizer</p>
                <h1 className="mt-3 text-3xl font-semibold tracking-normal text-white sm:text-5xl">
                  Optimize a prompt, then generate the answer.
                </h1>
                <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-gray-400">
                  A focused workspace for turning rough ideas into stronger AI prompts and complete responses.
                </p>
              </div>
            )}

            {hasStarted && (
              <div className="mx-auto mt-8 grid w-full max-w-5xl gap-4 lg:grid-cols-[0.9fr_1.5fr]">
                <article className="rounded-lg border border-gray-700 bg-[#1a1a1a] p-5 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">Optimized Prompt</h2>
                    <button
                      type="button"
                      disabled={!optimizedPrompt}
                      onClick={() => handleCopy(optimizedPrompt)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-700 hover:text-gray-200 disabled:opacity-40"
                      title="Copy optimized prompt"
                    >
                      <Clipboard className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-4 min-h-[180px] whitespace-pre-wrap text-sm leading-7 text-gray-300">
                    {step === 'optimizing' ? 'Optimizing your prompt...' : optimizedPrompt}
                  </div>
                </article>

                <article className="rounded-lg border border-gray-700 bg-[#1a1a1a] p-5 shadow-sm">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400">Final Answer</h2>
                    <button
                      type="button"
                      disabled={!finalAnswer}
                      onClick={() => handleCopy(finalAnswer)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-500 transition hover:bg-gray-700 hover:text-gray-200 disabled:opacity-40"
                      title="Copy final answer"
                    >
                      <Clipboard className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-4 min-h-[180px] whitespace-pre-wrap text-sm leading-7 text-gray-300">
                    {step === 'generating' ? 'Generating the final answer...' : finalAnswer}
                  </div>
                </article>

                {error && (
                  <p className="rounded-lg border border-red-900 bg-red-950 px-4 py-3 text-sm text-red-400 lg:col-span-2">
                    {error}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Fixed input section at bottom */}
        <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-700 bg-transparent px-1 pt-6 pb-[10px] sm:px-4 backdrop-blur-md">
          <div className="mx-auto w-full max-w-3xl">
            <div className="bg-[#1a1a1a] p-3 shadow-lg">
              <textarea
                ref={textareaRef}
                value={prompt}
                onChange={handlePromptChange}
                placeholder="Ask for anything you want optimized and answered..."
                className="w-full rounded-lg border-0 bg-[#0d0d0d] px-4 py-3 text-base leading-6 text-white outline-none placeholder:text-gray-500 resize-none"
                style={{ minHeight: '72px', maxHeight: '400px', overflow: 'hidden' }}
              />

              <div className="flex flex-col gap-3 border-t border-gray-700 px-2 pb-1 pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="grid grid-cols-2 rounded-full bg-[#0d0d0d] p-1">
                  {modes.map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMode(option)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        mode === option ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={!trimmedPrompt || isWorking}
                  onClick={handleGenerate}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition disabled:cursor-not-allowed disabled:bg-gray-700"
                >
                  {isWorking ? <Loader2 className="h-4 w-4 animate-spin" /> : <SendHorizontal className="h-4 w-4" />}
                  {isWorking ? (step === 'optimizing' ? 'Optimizing' : 'Generating') : 'Optimize & Generate'}
                </button>
              </div>
            </div>

            <p className="mt-2 px-2 text-sm text-gray-500">{modeCopy[mode]}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PromptOptimizerPage;

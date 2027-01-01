import { useState } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { queryKnowledgeBase, SUGGESTED_QUESTIONS } from '../../data/assistantKnowledge';

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
}

export function AskShazan() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Hi! I'm Ask Shazan — a curated, verified knowledge-base search (no external AI API guessing). Ask about Mohammed Shazan's projects, stack, education, internship, or contact details.",
    },
  ]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;

    const match = queryKnowledgeBase(trimmed);
    const reply = match
      ? match.answer
      : "I don't have verified information for that specific question in the curated knowledge base. Please check the portfolio sections or reach out directly at mohammedshazan888@gmail.com.";

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      { id: `a-${Date.now() + 1}`, sender: 'assistant', text: reply },
    ]);
    setInput('');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close Ask Shazan assistant' : 'Open Ask Shazan assistant'}
        className="fixed bottom-6 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-accent-cyan/40 bg-midnight-card/95 px-4 py-3 font-mono text-xs font-medium text-accent-cyan shadow-glow-cyan backdrop-blur-xl transition hover:bg-accent-cyan/15"
      >
        {open ? <X className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        <span>{open ? 'Close' : 'Ask Shazan'}</span>
      </button>

      {open && (
        <aside
          aria-label="Ask Shazan knowledge-base assistant"
          className="glass-panel fixed bottom-20 right-5 z-50 flex h-[480px] max-h-[75vh] w-[360px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-midnight-border bg-midnight-secondary/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-cyan/15 text-accent-cyan">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-text-primary">Ask Shazan</p>
                <p className="font-mono text-[10px] text-text-secondary">
                  Curated Knowledge Base (Verified FAQ)
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close panel"
              className="rounded-md p-1 text-text-secondary hover:text-text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
            {messages.map((m) => (
              <div
                key={m.id}
                className={
                  m.sender === 'user'
                    ? 'ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-accent-blue px-3.5 py-2.5 text-white'
                    : 'mr-auto max-w-[90%] rounded-xl rounded-tl-sm border border-midnight-border bg-midnight-secondary px-3.5 py-2.5 text-text-primary'
                }
              >
                {m.text}
              </div>
            ))}

            <div className="flex flex-wrap gap-1.5 pt-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => ask(q)}
                  className="rounded-full border border-midnight-border bg-midnight-card px-2.5 py-1 text-left font-mono text-[10px] text-text-secondary transition hover:border-accent-cyan/50 hover:text-accent-cyan"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-2 border-t border-midnight-border bg-midnight-secondary/90 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects..."
              aria-label="Question for Ask Shazan"
              className="flex-1 rounded-lg border border-midnight-border bg-midnight-card px-3 py-2 text-xs text-text-primary placeholder:text-text-secondary/70 focus:border-accent-cyan focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send question"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent-blue text-white transition hover:bg-accent-blue/80"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}

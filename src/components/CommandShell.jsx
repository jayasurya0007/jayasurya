import { useEffect, useRef, useState } from 'react';
import '../css/CommandShell.css';

const QUICK_COMMANDS = [
  'help',
  'whoami',
  'ls projects',
  'skills',
  'experience',
  'contact',
  'clear',
];

const INITIAL_LOGS = [
  { type: 'sys', text: 'PORTFOLIO_OS v2.6 // INTERACTIVE KERNEL READY' },
  { type: 'hint', text: 'Type a command or click a shortcut below. Press ESC to close.' },
];

/**
 * Interactive hacker CLI modal allowing visitors to inspect portfolio data
 * or jump directly to sections via typed commands or clickable chips.
 */
const CommandShell = ({ isOpen, onClose, onNavigate, onTriggerGlitch }) => {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [logs]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const appendOutput = (cmd, lines) => {
    setLogs((prev) => [
      ...prev,
      { type: 'cmd', text: `$ ${cmd}` },
      ...lines.map((text) => ({ type: 'out', text })),
    ]);
  };

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setLogs(INITIAL_LOGS);
      return;
    }

    if (cmd === 'exit' || cmd === 'quit') {
      onClose();
      return;
    }

    if (cmd === 'help') {
      appendOutput(rawCmd, [
        'AVAILABLE COMMANDS:',
        '  whoami          -> show developer profile & role',
        '  ls projects     -> list shipped builds & jump to #projects',
        '  skills          -> print tech stack & jump to #skills',
        '  experience      -> print internship log & jump to #experience',
        '  contact         -> show contact channels & jump to #contact',
        '  open <section>  -> jump to home | about | projects | skills | experience | contact',
        '  glitch          -> trigger signal burst in hero monitor',
        '  clear / exit    -> clear output or close terminal',
      ]);
      return;
    }

    if (cmd === 'whoami' || cmd === 'about' || cmd === 'cat about.txt') {
      appendOutput(rawCmd, [
        'USER: Jayasurya R | Full Stack Crafter & Code Alchemist',
        'STACK: React, Node.js, MongoDB, PostgreSQL, Solidity, Ethers.js, AWS',
        'FOCUS: Scalable web apps, real-time streaming, and Web3 smart contracts.',
      ]);
      if (cmd !== 'whoami') {
        onNavigate('about');
      }
      return;
    }

    if (cmd === 'ls projects' || cmd === 'projects' || cmd === 'ls') {
      appendOutput(rawCmd, [
        '[0x01] Twin AI         — AI Clones on Blockchain (Next.js 14, Base, Solidity)',
        '[0x02] Anti-Fake       — Verifiable NFT Academic Certificates (Lukso, IPFS)',
        '[0x03] RESQ            — Real-Time Emergency Coordination (Expo, WebSocket)',
        '[0x04] StreamSyncJJ    — Encrypted Synchronized Live Streaming (HLS, AWS)',
        '-> Navigating to #projects...',
      ]);
      onNavigate('projects');
      return;
    }

    if (cmd === 'skills' || cmd === 'env') {
      appendOutput(rawCmd, [
        'FRONTEND:   ReactJS, HTML/CSS, Bootstrap, JavaScript',
        'BACKEND:    Node.js, Express.js, MongoDB, Mongoose, SQL, Python, PostgreSQL, REST API',
        'BLOCKCHAIN: Solidity, Ethers.js',
        'TOOLS:      Git, GitHub, AWS, Figma',
        '-> Navigating to #skills...',
      ]);
      onNavigate('skills');
      return;
    }

    if (cmd === 'experience' || cmd === 'exp' || cmd === 'history') {
      appendOutput(rawCmd, [
        'AI/ML Intern @ Innovate Intern (March 2024 – May 2024)',
        '  • Human motion detection system using OpenCV & Python',
        '  • Real-time video stream computer vision analysis',
        '-> Navigating to #experience...',
      ]);
      onNavigate('experience');
      return;
    }

    if (cmd === 'contact') {
      appendOutput(rawCmd, [
        'LOCATION: Chennai, Tamilnadu',
        'EMAIL:    jayasuryar849@gmail.com',
        'X:        https://x.com/_jayasurya_r',
        '-> Navigating to #contact...',
      ]);
      onNavigate('contact');
      return;
    }

    if (cmd === 'glitch') {
      onTriggerGlitch();
      appendOutput(rawCmd, ['[SIGNAL] Injected glitch burst into /dev/pts/0 monitor.']);
      return;
    }

    if (cmd.startsWith('open ')) {
      const target = cmd.replace('open ', '').trim();
      const valid = ['home', 'about', 'projects', 'skills', 'experience', 'contact'];
      if (valid.includes(target)) {
        appendOutput(rawCmd, [`-> Jumping to #${target}...`]);
        onNavigate(target);
        onClose();
      } else {
        appendOutput(rawCmd, [`ERR: Unknown section "${target}". Try: ${valid.join(', ')}`]);
      }
      return;
    }

    appendOutput(rawCmd, [`sh: command not found: ${rawCmd}. Type "help" for available commands.`]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeCommand(input);
    setInput('');
  };

  return (
    <div className="shell-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Interactive developer terminal">
      <div className="shell-window" onClick={(e) => e.stopPropagation()}>
        <div className="shell-header">
          <span>root@jayasurya:~# interactive_shell</span>
          <button type="button" className="shell-close" onClick={onClose} aria-label="Close terminal">
            [ESC / ×]
          </button>
        </div>

        <div className="shell-quickbar">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="shell-chip"
              onClick={() => executeCommand(cmd)}
            >
              {cmd}
            </button>
          ))}
        </div>

        <div className="shell-body" ref={bodyRef}>
          {logs.map((entry, idx) => (
            <div key={idx} className={`shell-line ${entry.type}`}>
              {entry.text}
            </div>
          ))}
        </div>

        <form className="shell-input-row" onSubmit={handleSubmit}>
          <span className="shell-prompt">$</span>
          <input
            ref={inputRef}
            type="text"
            className="shell-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="type a command (e.g. help, ls projects, skills)..."
            spellCheck={false}
            autoComplete="off"
          />
          <button type="submit" className="shell-run">
            RUN ↵
          </button>
        </form>
      </div>
    </div>
  );
};

export default CommandShell;

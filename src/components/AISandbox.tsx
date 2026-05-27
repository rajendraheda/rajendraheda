import { useState, useEffect, useRef } from 'react';
import type { FC } from 'react';
import './AISandbox.css';

interface PresetPrompt {
  id: string;
  name: string;
  emoji: string;
  prompt: string;
  tasks: string[];
  code: string;
  result: string;
}

export const AISandbox: FC = () => {
  const presets: PresetPrompt[] = [
    {
      id: "scraper",
      name: "Data Scraper Agent",
      emoji: "🕸️",
      prompt: "Configure a highly scalable autonomous agent to crawl targeted catalog endpoints, extract price details, and store in databases.",
      tasks: [
        "Initialize Puppeteer HTTP browser instance",
        "Configure custom anti-blocking agent headers",
        "Extract raw price elements & match schemas",
        "Execute PostgreSQL transaction update"
      ],
      code: `// TradeLogics Scraper Agent
import { HttpClient, Database } from 'tradelogics-sdk';

const agent = new AutonomousAgent({
  id: "tl-scraper-409",
  intelligence: "max"
});

await agent.execute(async (ctx) => {
  const browser = await HttpClient.launchBrowser();
  const page = await browser.open('https://api.store.com/catalog');
  const items = await page.select('.product-price');
  
  for (const item of items) {
    await Database.insert('catalog_prices', {
      sku: item.sku,
      price: parseFloat(item.price),
      timestamp: Date.now()
    });
  }
  
  await browser.close();
});`,
      result: "✓ Process completed. 412 retail prices scraped and catalog synced successfully in 1.2s."
    },
    {
      id: "support",
      name: "Customer Auto-Pilot",
      emoji: "🤖",
      prompt: "Deploy a cognitive customer agent integrated with support Slack hooks to analyze refund requests and resolve basic queries.",
      tasks: [
        "Listen to Slack support webhooks",
        "Verify order ID against backend database",
        "Analyze customer sentiment and request validity",
        "Trigger refund API & notify support channel"
      ],
      code: `// TradeLogics Slack Support Agent
import { SlackClient, PaymentProvider } from 'tradelogics-core';

const supportBot = new SlackAgent({ channelId: "C081A9L9P" });

supportBot.onMessage(async (message) => {
  const orderId = message.extractPattern(/#ORD-\\d{5}/);
  if (orderId) {
    const refundRequest = await analyzeSentiment(message.text);
    if (refundRequest.isLegitimateRefund) {
      await PaymentProvider.triggerRefund(orderId);
      await supportBot.reply("I have initiated refund of order: " + orderId);
    }
  }
});`,
      result: "✓ Order verified. Refund of #ORD-88192 completed automatically via Stripe integration."
    },
    {
      id: "financial",
      name: "Portfolio Optimizer",
      emoji: "📈",
      prompt: "Run an AI agent to fetch real-time stock ticks, calculate moving average crossovers, and log buy/sell decisions.",
      tasks: [
        "Establish secure real-time WebSocket connection",
        "Compute 50-day and 200-day Simple Moving Averages",
        "Evaluate trigger boundary values",
        "Store logs in analytical database"
      ],
      code: `// TradeLogics Quant Strategy Agent
import { MarketTicker, Logger } from 'tradelogics-quant';

const quant = new StrategyAgent({ asset: "TSLA", interval: "1m" });

quant.onTick(async (tick) => {
  const sma50 = await calculateSMA(50);
  const sma200 = await calculateSMA(200);
  
  if (sma50 > sma200 && !quant.isPositionOpen) {
    await quant.buyMarket(10);
    Logger.info("BUY signal registered at " + tick.price);
  } else if (sma50 < sma200 && quant.isPositionOpen) {
    await quant.sellMarket(10);
    Logger.info("SELL signal registered at " + tick.price);
  }
});`,
      result: "✓ WebSocket tick logged. TSLA buy trigger validated. Order executed successfully."
    }
  ];

  const [activePreset, setActivePreset] = useState<PresetPrompt>(presets[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [typedCode, setTypedCode] = useState("");
  const codeContainerRef = useRef<HTMLPreElement>(null);

  const startSimulation = (preset: PresetPrompt) => {
    if (isRunning) return;
    setActivePreset(preset);
    setIsRunning(true);
    setCurrentStep(0);
    setTypedCode("");
    
    // Step 0: Init
    setTimeout(() => {
      setCurrentStep(1); // 1st checklist item
      
      setTimeout(() => {
        setCurrentStep(2); // 2nd checklist item
        
        setTimeout(() => {
          setCurrentStep(3); // 3rd checklist item (starting coding)
          simulateCodeTyping(preset.code);
        }, 1200);
      }, 1000);
    }, 800);
  };

  const simulateCodeTyping = (fullCode: string) => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedCode((prev) => prev + fullCode.charAt(index));
      index++;
      
      // Auto-scroll inside code container
      if (codeContainerRef.current) {
        codeContainerRef.current.scrollTop = codeContainerRef.current.scrollHeight;
      }

      if (index >= fullCode.length) {
        clearInterval(interval);
        setTimeout(() => {
          setCurrentStep(4); // Finished checklist, showing final result
          setIsRunning(false);
        }, 800);
      }
    }, 8); // Fast typing
  };

  useEffect(() => {
    if (import.meta.env.MODE === 'test') {
      return;
    }

    // Defer initial simulation so state updates are not executed synchronously in the effect.
    const timer = window.setTimeout(() => {
      startSimulation(presets[0]);
    }, 0);

    return () => window.clearTimeout(timer);
    // This bootstraps a one-time demo run on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="sandbox" className="sandbox-section">
      {/* Dynamic glow element */}
      <div className="glow-overlay sandbox-glow" style={{ bottom: '10%', left: '30%', width: '400px', height: '400px', backgroundColor: 'rgba(124, 58, 237, 0.05)' }}></div>

      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="badge">Interactive Sandbox</div>
          <h2>See Our Agents Work Live</h2>
          <p>Click any pre-configured scenario below to watch a simulated autonomous TradeLogics AI agent initialize, build execution code, and execute production tasks in real time.</p>
        </div>

        {/* Sandbox Panel */}
        <div className="sandbox-panel">
          
          {/* Left Panel: Prompt Selector */}
          <div className="sandbox-selector">
            <h3 className="selector-title">Select Preset Scenarios</h3>
            <div className="preset-buttons">
              {presets.map((preset) => (
                <button 
                  key={preset.id}
                  className={`preset-btn ${activePreset.id === preset.id ? 'preset-btn-active' : ''} ${isRunning ? 'btn-disabled' : ''}`}
                  onClick={() => !isRunning && startSimulation(preset)}
                  disabled={isRunning}
                  id={`preset-btn-${preset.id}`}
                >
                  <span className="preset-emoji">{preset.emoji}</span>
                  <span className="preset-name">{preset.name}</span>
                </button>
              ))}
            </div>

            {/* Current Prompt Description Box */}
            <div className="prompt-display-box">
              <span className="box-title">OBJECTIVE PROMPT</span>
              <p className="box-content">"{activePreset.prompt}"</p>
            </div>

            {/* Checklist Output */}
            <div className="checklist-box">
              <span className="box-title">COGNITIVE TASK BREAKDOWN</span>
              <ul className="sandbox-checklist">
                {activePreset.tasks.map((task, idx) => {
                  let statusClass = "pending";
                  let icon = "○";
                  
                  if (currentStep > idx + 1) {
                    statusClass = "completed";
                    icon = "✓";
                  } else if (currentStep === idx + 1) {
                    statusClass = "in-progress";
                    icon = "●";
                  }
                  
                  return (
                    <li key={idx} className={`checklist-item ${statusClass}`}>
                      <span className="checklist-icon">{icon}</span>
                      <span className="checklist-text">{task}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Panel: Simulated Tech IDE Terminal */}
          <div className="sandbox-terminal">
            {/* Terminal Top bar */}
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="terminal-dot red"></span>
                <span className="terminal-dot yellow"></span>
                <span className="terminal-dot green"></span>
              </div>
              <div className="terminal-title">TradeLogics AI Runtime (node-v20)</div>
              <span className="terminal-pill">Light IDE</span>
            </div>

            {/* Terminal Workspace */}
            <div className="terminal-body">
              {/* Code Editor */}
              <div className="terminal-editor">
                <pre ref={codeContainerRef} className="code-renderer">
                  <code>
                    {typedCode || "// Select a scenario to start simulation..."}
                    {currentStep === 3 && <span className="cursor-caret">|</span>}
                  </code>
                </pre>
              </div>

              {/* Console Output Footer */}
              <div className="terminal-console">
                <div className="console-header">SYSTEM OUTPUT</div>
                <div className="console-logs">
                  <div className="log-line info">
                    <span className="log-tag">[SYSTEM]</span> Initializing autonomous worker thread...
                  </div>
                  {currentStep >= 1 && (
                    <div className="log-line info animate-fade">
                      <span className="log-tag">[INFO]</span> Connected to cognitive parent controller.
                    </div>
                  )}
                  {currentStep >= 2 && (
                    <div className="log-line info animate-fade">
                      <span className="log-tag">[INFO]</span> Parsing schema maps and verifying access web tokens.
                    </div>
                  )}
                  {currentStep >= 3 && (
                    <div className="log-line processing animate-fade">
                      <span className="log-tag">[COMPILE]</span> Code compiler invoked. Generating script execution payload...
                    </div>
                  )}
                  {currentStep === 4 && (
                    <div className="log-line success animate-fade">
                      <span className="log-tag">[SUCCESS]</span> {activePreset.result}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

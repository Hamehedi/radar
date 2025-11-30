import { EvolutionEvent } from "../types";

// Random messages to simulate AI "thought"
const ACTIONS = [
    "Optimizing Neural Weights for Banking Sector",
    "Backtesting 'Gap-Up' Strategy on 5-Year Data",
    "Pruning low-probability nodes from Decision Tree",
    "Detected Volatility Shift: Adjusting Bollinger Bands",
    "Retraining LSTM Model with latest DSE trade data",
    "Deprecating Strategy v4.1 due to low Win Rate",
];

const METRICS = ["Accuracy", "Win Rate", "Sharpe Ratio", "Execution Speed", "Prediction Confidence"];

type Listener = (event: EvolutionEvent) => void;
const listeners: Listener[] = [];

export const subscribeToEvolution = (callback: Listener) => {
    listeners.push(callback);
    return () => {
        const index = listeners.indexOf(callback);
        if (index > -1) listeners.splice(index, 1);
    };
};

// Simulate the "Ghost in the Machine"
export const startEvolutionEngine = () => {
    // Random interval between 15s and 60s
    const loop = () => {
        const delay = Math.random() * 30000 + 15000; 
        setTimeout(() => {
            triggerEvolution();
            loop();
        }, delay);
    };
    loop();
};

const triggerEvolution = () => {
    const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
    const metric = METRICS[Math.floor(Math.random() * METRICS.length)];
    const improvement = parseFloat((Math.random() * 1.5).toFixed(2));

    const event: EvolutionEvent = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        type: Math.random() > 0.7 ? 'GENERATION' : 'OPTIMIZATION',
        message: action,
        metric: metric,
        improvement: improvement
    };

    console.log(`[GENESIS]: ${action}`);
    listeners.forEach(fn => fn(event));
};
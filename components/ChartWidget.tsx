import React, { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, CrosshairMode, IChartApi, ISeriesApi } from 'lightweight-charts';
import { mockCandles } from '../services/mockData';
import { wsService } from '../services/websocket';
import { Maximize2, RefreshCw } from 'lucide-react';

export const ChartWidget: React.FC = () => {
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<IChartApi | null>(null);
    const candleSeriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
    const volumeSeriesRef = useRef<ISeriesApi<"Histogram"> | null>(null);
    const [lastCandle, setLastCandle] = useState<any>(null);

    // Initial Data Prep
    // Convert relative time string (e.g. "10:00") to Unix Timestamp for today
    const processData = (candles: any[]) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const startOfDay = today.getTime() / 1000;

        return candles.map((c, i) => {
             // Mocking time progression for today
             const time = startOfDay + (i * 15 * 60); // 15 min candles
             return {
                 time: time,
                 open: c.open,
                 high: c.high,
                 low: c.low,
                 close: c.close,
                 value: c.volume, // For volume series
                 color: c.close >= c.open ? '#10b981' : '#f43f5e'
             };
        });
    };

    useEffect(() => {
        if (!chartContainerRef.current) return;

        const handleResize = () => {
            chartRef.current?.applyOptions({ width: chartContainerRef.current?.clientWidth });
        };

        const chart = createChart(chartContainerRef.current, {
            layout: {
                background: { type: ColorType.Solid, color: 'transparent' },
                textColor: '#94a3b8',
            },
            grid: {
                vertLines: { color: 'rgba(255, 255, 255, 0.05)' },
                horzLines: { color: 'rgba(255, 255, 255, 0.05)' },
            },
            width: chartContainerRef.current.clientWidth,
            height: 400,
            crosshair: {
                mode: CrosshairMode.Normal,
            },
            timeScale: {
                timeVisible: true,
                secondsVisible: false,
                borderColor: 'rgba(255, 255, 255, 0.1)',
            },
            rightPriceScale: {
                borderColor: 'rgba(255, 255, 255, 0.1)',
            },
        });

        chartRef.current = chart;

        // Volume Series (Overlay)
        const volumeSeries = chart.addHistogramSeries({
            priceFormat: {
                type: 'volume',
            },
            priceScaleId: '', // Overlay
            color: '#26a69a',
        });
        
        // Configure Volume Scale
        volumeSeries.priceScale().applyOptions({
            scaleMargins: {
                top: 0.8, // Push to bottom
                bottom: 0,
            },
        });
        volumeSeriesRef.current = volumeSeries;


        // Candlestick Series
        const candleSeries = chart.addCandlestickSeries({
            upColor: '#10b981',
            downColor: '#f43f5e',
            borderVisible: false,
            wickUpColor: '#10b981',
            wickDownColor: '#f43f5e',
        });
        candleSeriesRef.current = candleSeries;

        // Load Initial Data
        const formattedData = processData(mockCandles);
        candleSeries.setData(formattedData);
        volumeSeries.setData(formattedData);
        
        // Fit Content
        chart.timeScale().fitContent();

        // Listen for Realtime Updates from WebSocket
        const unsub = wsService.subscribe((msg) => {
            if (msg.type === 'trade_tick' || msg.type === 'replay_tick') {
                // In a real app, we'd aggregate ticks into candles
                // Here we simulate updating the last candle's close price
                const currentData = formattedData[formattedData.length - 1];
                const newClose = currentData.close + (Math.random() - 0.5) * 2; // Simulated volatility
                
                const updatedCandle = {
                    ...currentData,
                    close: newClose,
                    high: Math.max(currentData.high, newClose),
                    low: Math.min(currentData.low, newClose),
                    color: newClose >= currentData.open ? '#10b981' : '#f43f5e'
                };

                candleSeries.update(updatedCandle);
                setLastCandle(updatedCandle);
            }
        });

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            chart.remove();
            unsub();
        };
    }, []);

    return (
        <div className="w-full h-full relative group">
            <div ref={chartContainerRef} className="w-full h-full" />
            
            {/* Live Indicator Overlay */}
            <div className="absolute top-4 left-4 flex gap-4 pointer-events-none z-10">
                <div className="flex items-center gap-2 bg-[#0a1019]/80 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-xs text-[#94a3b8] font-mono">DSEX Index</span>
                </div>
                {lastCandle && (
                    <div className="flex items-center gap-2 bg-[#0a1019]/80 backdrop-blur px-3 py-1.5 rounded-lg border border-white/10">
                        <span className={`text-xs font-mono font-bold ${lastCandle.close >= lastCandle.open ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {lastCandle.close.toFixed(1)}
                        </span>
                    </div>
                )}
            </div>

            {/* Tools Overlay */}
            <div className="absolute top-4 right-14 flex gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 bg-[#1f2937] hover:bg-[#374151] rounded text-[#94a3b8] hover:text-white border border-white/10">
                    <RefreshCw size={14} />
                </button>
                <button className="p-1.5 bg-[#1f2937] hover:bg-[#374151] rounded text-[#94a3b8] hover:text-white border border-white/10">
                    <Maximize2 size={14} />
                </button>
            </div>
        </div>
    );
};
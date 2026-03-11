'use client'
import React, { useEffect, useRef } from 'react'
import { createChart, ColorType } from 'lightweight-charts'

export default function TradingViewChart({ data, colors = {}, entry, target, stop }) {
    const chartContainerRef = useRef()

    useEffect(() => {
        const handleResize = () => {
            chart.applyOptions({ width: chartContainerRef.current.clientWidth })
        }

        const chart = createChart(chartContainerRef.current, {
            layout: {
                background: { type: ColorType.Solid, color: 'transparent' },
                textColor: '#94A3B8',
                fontSize: 10,
                fontFamily: 'DM Mono',
            },
            grid: {
                vertLines: { color: 'rgba(30, 58, 95, 0.2)' },
                horzLines: { color: 'rgba(30, 58, 95, 0.2)' },
            },
            width: chartContainerRef.current.clientWidth,
            height: 400,
            timeScale: {
                borderColor: '#1E3A5F',
            },
        })

        const candlestickSeries = chart.addCandlestickSeries({
            upColor: '#10B981',
            downColor: '#EF4444',
            borderVisible: false,
            wickUpColor: '#10B981',
            wickDownColor: '#EF4444',
        })

        candlestickSeries.setData(data)

        // Add horizontal price lines for the trade setup
        if (entry) {
            candlestickSeries.createPriceLine({
                price: entry,
                color: '#06B6D4',
                lineWidth: 2,
                lineStyle: 0,
                axisLabelVisible: true,
                title: 'ENTRY',
            })
        }

        if (target) {
            candlestickSeries.createPriceLine({
                price: target,
                color: '#10B981',
                lineWidth: 2,
                lineStyle: 1,
                axisLabelVisible: true,
                title: 'TARGET',
            })
        }

        if (stop) {
            candlestickSeries.createPriceLine({
                price: stop,
                color: '#EF4444',
                lineWidth: 2,
                lineStyle: 1,
                axisLabelVisible: true,
                title: 'STOP LOSS',
            })
        }

        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
            chart.remove()
        }
    }, [data, entry, target, stop])

    return <div ref={chartContainerRef} className="w-full" />
}

import React from 'react';
import { Line } from 'react-chartjs-2';
import { DiaryEntry } from '../services/api';

interface EmotionChartProps {
    data: DiaryEntry[];
}

const EmotionChart: React.FC<EmotionChartProps> = ({ data }) => {
    // Sort data by date just in case
    const sortedData = [...data].sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());

    const chartData = {
        labels: sortedData.map(entry => new Date(entry.created_at).toLocaleDateString()),
        datasets: [
            {
                label: 'Emotional Score',
                data: sortedData.map(entry => entry.emotion_score !== undefined ? entry.emotion_score : 0),
                fill: false,
                backgroundColor: 'rgba(75,192,192,0.4)',
                borderColor: 'rgba(75,192,192,1)',
                tension: 0.1
            },
        ],
    };

    const options = {
        scales: {
            yAxes: [
                {
                    ticks: {
                        beginAtZero: true,
                        suggestedMax: 10,
                        suggestedMin: -10
                    },
                    scaleLabel: {
                        display: true,
                        labelString: 'Score'
                    }
                }
            ],
            xAxes: [
                {
                    scaleLabel: {
                        display: true,
                        labelString: 'Date'
                    }
                }
            ]
        },
        maintainAspectRatio: false
    };

    if (!data || data.length === 0) {
        return <p>No data to display chart.</p>;
    }

    return (
        <div style={{ height: '300px', width: '100%' }}>
            <Line data={chartData} options={options} />
        </div>
    );
};

export default EmotionChart;

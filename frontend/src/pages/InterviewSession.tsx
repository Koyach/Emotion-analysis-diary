import React, { useState } from 'react';
import ChatInterface from '../components/ChatInterface';

const InterviewSession: React.FC = () => {
    // Generate a simple session ID based on timestamp for now
    // In a real app, this should probably come from a created Diary Entry ID
    const [sessionId] = useState(`session-${Date.now()}`);

    return (
        <div style={{ height: '90vh', padding: '20px', display: 'flex', flexDirection: 'column' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '20px' }}>Emotion Analysis Diary</h1>
            <div style={{ flex: 1, overflow: 'hidden' }}>
                <ChatInterface sessionId={sessionId} />
            </div>
        </div>
    );
};

export default InterviewSession;

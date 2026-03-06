import { useEffect, useState } from 'react'
import './leave-a-message.css'
import CommentDisplay from '../../components/comment-display/comment-display'
import { createClient } from '@supabase/supabase-js';
import {
    Auth,
    // Import predefined theme

} from '@supabase/auth-ui-react'
import useMobileBreakpoint from '../../hooks/useMobileBreakpoint';
// customTheme removed
export default function LeaveAMessage() {
    const supabaseUrl = "https://xaceyitubxwmzzucdpgb.supabase.co";
    const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9." + "eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhhY2V5aXR1Ynh3bXp6dWNkcGdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mjk1OTMyMjAsImV4cCI6MjA0NTE2OTIyMH0." + "DpZYXK4TAj91ElBYmkpYrJxkzBsUlsjb9mbiirtRLsE";
    const supabase = createClient(supabaseUrl, supabaseKey);
    const [user, setUser] = useState<string | null>(null);
    const [messages, setMessages] = useState<any[]>([]);
    const [inputText, setInputText] = useState('');
    const isMobile = useMobileBreakpoint(768);

    useEffect(() => {
        getSession();
        fetchMessages();
    }, [])

    async function fetchMessages() {
        // Fetch existing messages. Fallback to general select since schema is unconfirmed.
        const { data } = await supabase.from('messages').select('*').limit(50);
        if (data) {
            setMessages(data);
        }
    }

    async function onSubmit() {
        if (!user) {
            alert("Please sign in to leave a message!");
            return;
        }
        if (!inputText.trim()) return;

        // "messgae" column is based on existing code typo previously present
        const { error } = await supabase.from('messages').insert([
            { messgae: inputText }
        ]);
        
        if (!error) {
            setInputText('');
            fetchMessages();
        } else {
            console.error("Error submitting message:", error);
            alert("Failed to send message: " + error.message);
        }
    }

    async function getSession() {
        await supabase.auth.getSession();
        const res = await supabase.auth.getUser()
        if (res) {
            setUser(res.data?.user?.email || null)
        }
    }

    return (
        <div className={`flex gap-20 ${isMobile ? 'column' : 'row'}`}>

            <div className='comment-box'>
                <div>
                    <span>Leave Your message...</span>
                </div>
                <div className='comments-display'>
                    {messages.map((msg, index) => (
                        <CommentDisplay 
                            key={index} 
                            message={msg.messgae || msg.message || "Blank message"} 
                            username={user?.split('@')[0] || "anonymous"} 
                        />
                    ))}
                    {messages.length === 0 && <span style={{color: 'var(--text-secondary)'}}>No messages yet.</span>}
                </div>
                <div className='comment-text-box' style={{ position: 'relative' }}>
                    <input 
                        type="text" 
                        className="custom-input" 
                        placeholder="Enter your text" 
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={(e) => { if (e.key === 'Enter') onSubmit(); }}
                    />
                    <button onClick={onSubmit} className='submit-btn'>Submit</button>
                    {!user && (
                        <div style={{ position: 'absolute', bottom: '-25px', left: '15px', color: '#f87171', fontSize: '0.85rem' }}>
                            You must be signed in to submit a message.
                        </div>
                    )}
                </div>

            </div>
            <div className={`auth-container flex align-center ${user ? ' column justify-center' : ''}`}>
                {user === null ? <Auth
                    supabaseClient={supabase}
                    providers={['google', 'github']}
                    redirectTo='http://localhost:5173/messages'
                    onlyThirdPartyProviders
                    appearance={{
                        style: {
                            button: { padding: '8px 16px', background: 'var(--accent-primary)', color: 'white', borderRadius: '8px', border: 'none', fontSize: '14px', width: '100%', marginBottom: '10px' },
                            anchor: { color: 'var(--accent-secondary)' },
                            container: { width: '100%' }
                        },
                    }}
                /> :
                    <>
                        <span>Hello!</span>
                        <span className='profile-title'> {user.split('@')[0]}</span>
                    </>
                }
            </div>
        </div>
    )
}

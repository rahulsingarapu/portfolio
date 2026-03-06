import './comment-display.css'

interface CommentProps {
    message: string;
    username: string;
}

export default function CommentDisplay({ message, username }: CommentProps) {
    return (
        <div className='dis-flex-col' >
            <div className='comment-display-container'>
                <span className='comment-text'>{message}</span>
            </div>
            <span className='username-text'>@{username}</span>
        </div>
    )
}

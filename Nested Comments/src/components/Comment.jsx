import { useState } from "react";

function Comment({ comment }) {
  const [showReplies, setShowReplies] = useState(false);

  const replyCount = comment.replies?.length || 0;
  const replyLabel = replyCount === 1 ? "reply" : "replies";

  const handleToggle = () => {
    setShowReplies((prev) => !prev);
  };

  return (
    <div className="comment">
      <strong>{comment.author}</strong>
      <p>{comment.text}</p>

      {replyCount > 0 && (
        <button type="button" onClick={handleToggle}>
          {showReplies ? "Hide" : "Show"} {replyCount}{" "}
          {replyLabel}
        </button>
      )}

      {showReplies && replyCount > 0 && (
        <div className="replies">
          {comment.replies.map((reply) => (
            <Comment key={reply.id} comment={reply} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Comment;
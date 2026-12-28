import { useState } from "react";

function Comment({ comment, onAddReply, onDelete }) {
  const [showReplies, setShowReplies] = useState(false);
  const [isReplying, setIsReplying] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [replyError, setReplyError] = useState("");

  const replyCount = comment.replies?.length || 0;
  const replyLabel = replyCount === 1 ? "reply" : "replies";

  const handleToggle = () => {
    setShowReplies((prev) => !prev);
  };

  const handleReplyClick = () => {
    setIsReplying(true);
    setReplyText("");
    setReplyError("");
  };

  const handleReplyChange = (e) => {
    setReplyText(e.target.value);
    setReplyError("");
  };

  const handleCancel = () => {
    setIsReplying(false);
    setReplyText("");
    setReplyError("");
  };

  const handleSubmitReply = (e) => {
    e.preventDefault();

    if (!replyText.trim()) {
      setReplyError("Reply is required.");
      return;
    }

    onAddReply(comment.id, replyText);
    setShowReplies(true);
    handleCancel();
  };

  return (
    <div className="comment">
      <strong>{comment.author}</strong>
      <p>{comment.text}</p>

      <div className="actions">
        <button type="button" onClick={handleReplyClick}>
          Reply
        </button>

        <button
          type="button"
          onClick={() => onDelete(comment.id)}
        >
          Delete
        </button>

        {replyCount > 0 && (
          <button type="button" onClick={handleToggle}>
            {showReplies ? "Hide" : "Show"} {replyCount}{" "}
            {replyLabel}
          </button>
        )}
      </div>

      {isReplying && (
        <form
          className="reply-form"
          onSubmit={handleSubmitReply}
        >
          <textarea
            value={replyText}
            onChange={handleReplyChange}
            placeholder="Write a reply..."
            rows={2}
            autoFocus
          />

          {replyError && (
            <p className="error">{replyError}</p>
          )}

          <div className="actions">
            <button type="submit">Post Reply</button>

            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {showReplies && replyCount > 0 && (
        <div className="replies">
          {comment.replies.map((reply) => (
            <Comment
              key={reply.id}
              comment={reply}
              onAddReply={onAddReply}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Comment;
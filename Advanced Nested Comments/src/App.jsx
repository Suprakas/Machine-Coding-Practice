import { useState } from "react";
import Comment from "./components/Comment";
import "./App.css";

const initialComments = [
  {
    id: 1,
    author: "Rahul Sharma",
    text: "Great explanation of React hooks!",
    replies: [
      {
        id: 2,
        author: "Priya Singh",
        text: "The useEffect example was helpful.",
        replies: [
          {
            id: 3,
            author: "Amit Kumar",
            text: "The cleanup function is important.",
            replies: [],
          },
        ],
      },
      {
        id: 4,
        author: "Sneha Das",
        text: "Please cover custom hooks next.",
        replies: [],
      },
    ],
  },
  {
    id: 5,
    author: "Rohit Verma",
    text: "Can you explain Redux Toolkit?",
    replies: [
      {
        id: 6,
        author: "Anjali Roy",
        text: "That would be really helpful.",
        replies: [],
      },
    ],
  },
  {
    id: 7,
    author: "Vikram Sen",
    text: "Thanks for sharing!",
    replies: [],
  },
];

const insertReply = (comments, parentId, newReply) => {
  return comments.map((comment) => {
    if (comment.id === parentId) {
      return {
        ...comment,
        replies: [...(comment.replies || []), newReply],
      };
    }

    return {
      ...comment,
      replies: insertReply(
        comment.replies || [],
        parentId,
        newReply
      ),
    };
  });
};

const deleteComment = (comments, targetId) => {
  return comments
    .filter((comment) => comment.id !== targetId)
    .map((comment) => ({
      ...comment,
      replies: deleteComment(
        comment.replies || [],
        targetId
      ),
    }));
};

function App() {
  const [comments, setComments] = useState(initialComments);
  const [commentText, setCommentText] = useState("");
  const [commentError, setCommentError] = useState("");

  const handleCommentChange = (e) => {
    setCommentText(e.target.value);
    setCommentError("");
  };

  const handleAddComment = (e) => {
    e.preventDefault();

    if (!commentText.trim()) {
      setCommentError("Comment is required.");
      return;
    }

    const newComment = {
      id: crypto.randomUUID(),
      author: "You",
      text: commentText.trim(),
      replies: [],
    };

    setComments((prev) => [...prev, newComment]);
    setCommentText("");
    setCommentError("");
  };

  const handleAddReply = (parentId, text) => {
    const newReply = {
      id: crypto.randomUUID(),
      author: "You",
      text: text.trim(),
      replies: [],
    };

    setComments((prev) =>
      insertReply(prev, parentId, newReply)
    );
  };

  const handleDeleteComment = (id) => {
    setComments((prev) => deleteComment(prev, id));
  };

  return (
    <div className="container">
      <h3>Nested Comments ({comments.length})</h3>

      <form
        className="comment-form"
        onSubmit={handleAddComment}
      >
        <textarea
          value={commentText}
          onChange={handleCommentChange}
          placeholder="Write a comment..."
          rows={3}
        />

        {commentError && (
          <p className="error">{commentError}</p>
        )}

        <button type="submit">Post Comment</button>
      </form>

      {comments.length > 0 ? (
        comments.map((comment) => (
          <Comment
            key={comment.id}
            comment={comment}
            onAddReply={handleAddReply}
            onDelete={handleDeleteComment}
          />
        ))
      ) : (
        <p>No comments yet.</p>
      )}
    </div>
  );
}

export default App;
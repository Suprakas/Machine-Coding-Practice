import Comment from "./components/Comment";
import "./App.css";

const commentsData = [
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

function App() {
  return (
    <div className="container">
      <h3>Nested Comments ({commentsData.length})</h3>

      {commentsData.length > 0 ? (
        commentsData.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))
      ) : (
        <p>No comments yet.</p>
      )}
    </div>
  );
}

export default App;
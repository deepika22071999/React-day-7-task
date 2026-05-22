import { useRef, useState } from "react";

function Task7() {

  const fileInputRef = useRef(null);

  const [profileImage, setProfileImage] = useState(
  "https://cdn-icons-png.flaticon.com/512/149/149071.png"
);

  const [likeCount, setLikeCount] = useState(0);
  const [liked, setLiked] = useState(false);

  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);

  // Image Upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];

    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  // Like Function
  const handleLike = () => {
    if (liked) {
      setLikeCount(likeCount - 1);
    } else {
      setLikeCount(likeCount + 1);
    }

    setLiked(!liked);
  };

  // Add Comment
  const handleComment = () => {
    if (comment.trim() !== "") {
      setComments([...comments, comment]);
      setComment("");
    }
  };

  // Delete Comment
  const deleteComment = (indexToDelete) => {
    const updatedComments = comments.filter(
      (_, index) => index !== indexToDelete
    );

    setComments(updatedComments);
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>

        <h1 style={styles.heading}>
          Profile Upload
        </h1>

        {/* Profile Image */}
        <img
          src={profileImage}
          alt="Profile"
          style={styles.image}
        />

        {/* Choose File */}
        <div style={{ marginTop: "15px" }}>
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageUpload}
          />
        </div>

        {/* Like Section */}
        <div style={styles.likeContainer}>

          <button
          onClick={handleLike}
          style={{
          ...styles.likeButton,
          color: liked ? "red" : "gray",
    }}
>
         {liked ? "❤️" : "🤍"}
          </button>

          <span style={styles.likeText}>
            {likeCount} Likes
          </span>

        </div>

        {/* Comment Section */}
        <div style={styles.commentSection}>

          <input
            type="text"
            placeholder="Write a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            style={styles.commentInput}
          />

          <button
            onClick={handleComment}
            style={styles.commentButton}
          >
            Add
          </button>

        </div>

        {/* Display Comments */}
        <div style={styles.commentsContainer}>

          {comments.map((item, index) => (

            <div key={index} style={styles.commentBox}>

              <p style={{ margin: 0 }}>
                💬 {item}
              </p>

              <button
                onClick={() => deleteComment(index)}
                style={styles.deleteButton}
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

const styles = {

  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #4e54c8, #8f94fb)",
    padding: "20px",
  },

  card: {
    backgroundColor: "white",
    width: "370px",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
    textAlign: "center",
  },

  heading: {
    color: "#333",
    marginBottom: "20px",
  },

  image: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid #4e54c8",
  },

  likeContainer: {
    marginTop: "20px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
  },

  likeButton: {
    border: "none",
    background: "none",
    fontSize: "28px",
    cursor: "pointer",
  },

  likeText: {
    fontWeight: "bold",
    fontSize: "18px",
  },

  commentSection: {
    marginTop: "20px",
    display: "flex",
    gap: "10px",
  },

  commentInput: {
    flex: 1,
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  commentButton: {
    padding: "10px 15px",
    border: "none",
    borderRadius: "5px",
    backgroundColor: "#4e54c8",
    color: "white",
    cursor: "pointer",
  },

  commentsContainer: {
    marginTop: "20px",
    textAlign: "left",
  },

  commentBox: {
    backgroundColor: "#f1f1f1",
    padding: "10px",
    borderRadius: "5px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  deleteButton: {
    border: "none",
    backgroundColor: "red",
    color: "white",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Task7;
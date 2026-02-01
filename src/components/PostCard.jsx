import { deleteDoc, doc } from "firebase/firestore";
import { db, auth } from "../firebase/config";
export const PostCard = ({post, toggle, setToggle}) => {
 const {id,title,description,author} = post;


 const handleDelete = async () => {
  try{
    const postDoc = doc(db, "post", id);
    await deleteDoc(postDoc);
    console.log("Post deleted");
    setToggle(!toggle);
  }
  catch(error){
    console.error("Error deleting post:", error);
  }
 }
  return (
    <div className="card">
      <h2 className="title">{title}</h2>
      <p className="description">{description}</p>

      <div className="control">
        <span className="author">👤 {author?.name}</span>
        {auth.currentUser?.uid === author?.id && (
          <span className="delete" onClick={handleDelete}>
            <i className="bi bi-trash3"></i>
          </span>
        )}
      </div>
    </div>
  )
}

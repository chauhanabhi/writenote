import { addDoc, collection } from "firebase/firestore";
import {db, auth} from "../firebase/config"
import { useNavigate } from "react-router-dom";

export const Create = () => {
   const navigate = useNavigate();
   const postRef = collection(db, "post");

    const handleSubmit = async (event) => {
      event.preventDefault();
      
      try{
        const document = {
        title: event.target.title.value,
        description : event.target.description.value,
        author: {
            name: auth.currentUser.displayName,
            id: auth.currentUser.uid
        }
      }
      await addDoc(postRef, document)
      navigate("/")
      }
      catch(error){
        onsole.error(error);
      }
    }
  return (
   <section className="cerate">
     <div className="heading">
        <h1>Add New Post</h1>
     </div>
     <form className="createPost" onSubmit={handleSubmit}>
     <input type="text" name="title" className="title" placeholder="Title" maxLength="50" required />
     <textarea type="text" name="description" className="description" placeholder="Description" maxLength="650" required></textarea>
      <button type="submit" className='submit'>Create</button>
     </form>
   </section>
  )
}

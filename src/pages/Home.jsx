import { useEffect, useState, useRef } from "react";
import { getDocs, collection } from "firebase/firestore";
import {db} from "../firebase/config"
import { PostCard } from "../components/PostCard";
import { useTitle } from "../hooks/useTitle"
import Skeleton from "react-loading-skeleton";

export const Home = ({title}) => {
  const [posts, setPosts] = useState(new Array(2).fill(false));
  const postRef = useRef (collection(db, "post"));
  const [toggle, setToggle] = useState(false)

  useEffect(() => {
    async function getProducts() {
      const data = await getDocs(postRef.current);
      const setData = data.docs.map((document) => ({...document.data(), id : document.id}));
      setPosts(setData);
      
    }
    console.log("---");
    
    getProducts()
  },[toggle])

useTitle(title, postRef);


  return (
  <section>
  {posts.map((post, index) =>(
    
   post ? (
    <PostCard key={post.id} post={post} toggle={toggle} setToggle={setToggle} />
   ):(
    <Skeleton key={index} />
   )
  ))}
    
  </section>
  )
}

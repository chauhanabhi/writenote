import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

export const SkeletonCard = () => {
  return (
     <SkeletonTheme baseColor="#202020" highlightColor="#444">
    <div className="card">
         <h2 className="title"><Skeleton/></h2>
         <p className="description"><Skeleton count={5} /></p>
   
         <div className="control">
           <span className="author"><Skeleton width="70px" /></span>
         </div>
       </div>
        </SkeletonTheme>
  )
}

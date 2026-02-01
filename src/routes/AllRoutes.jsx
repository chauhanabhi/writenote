import { Routes, Route } from "react-router-dom";
import { Home, PostDetail, PageNotFound, Create } from "../pages";
import { ProtectedRoutes } from "./ProtectedRoutes";
export const AllRoutes = () => {
  return (
    <main>
       <Routes>
        <Route path="/" element={<Home title="Home" />} />
        <Route path="/create" element={<ProtectedRoutes><Create title="Create" /></ProtectedRoutes>} />
        <Route path="/post-detail" element={<PostDetail title="Post Detail" />} />
        <Route path="*" element={<PageNotFound title="Post Detail"  />} />
        </Routes>
    </main>
  )
}

import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import AuthenticationHomePage from "../Pages/AuthenticationComponents/AuthenticationHomePage";
import HomePage from "../Pages/AuthenticationComponents/HomePage";
import Login from "../Pages/AuthenticationComponents/Login";
import Register from "../Pages/AuthenticationComponents/Register";
import InstructorCoursesDetails from "../Pages/HomeComponents/InstructorCoursesDetails";
import InstructorHome from "../Pages/HomeComponents/InstructorHome";
import InstructorHomeBody from "../Pages/HomeComponents/InstructorHomeBody";
import InstructorProfile from "../Pages/HomeComponents/InstructorProfile";
import StudentCartBody from "../Pages/HomeComponents/StudentCartBody";
import StudentCoursesBody from "../Pages/HomeComponents/StudentCoursesBody";
import StudentCoursesDetails from "../Pages/HomeComponents/StudentCoursesDetails";
import StudentHome from "../Pages/HomeComponents/StudentHome";
import StudentHomeBody from "../Pages/HomeComponents/StudentHomeBody";
import StudentProfile from "../Pages/HomeComponents/StudentProfile";
import ProtectedRoute from "./ProtectedRoute";
const router = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path="" element={<AuthenticationHomePage />}>
                <Route index element={<HomePage />} />
                <Route path="register" element={<Register />} />
                <Route path="login" element={<Login />} />
            </Route>
            <Route path="instructor" element={<ProtectedRoute allowedRole="instructor"><InstructorHome /></ProtectedRoute>}>
                <Route path="home" element={<InstructorHomeBody />} />
                <Route path="profile" element={<InstructorProfile />} />
                {/* <Route path="courses" element={<InstructorCoursesBody />} /> */}
                <Route path="courses/:courseId" element={<InstructorCoursesDetails />} />
            </Route>
            <Route path="student" element={<ProtectedRoute allowedRole="student"><StudentHome /></ProtectedRoute>}>
                <Route path="home" element={<StudentHomeBody />} />
                <Route path="cart" element={<StudentCartBody />} />
                <Route path="profile" element={<StudentProfile />} />
                <Route path="courses" element={<StudentCoursesBody />} />
                <Route path="courses/:courseId" element={<StudentCoursesDetails />} />
            </Route> 
        </>
    )
);

export default router;

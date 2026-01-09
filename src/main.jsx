import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import PWAPrompt from 'react-ios-pwa-prompt';
import UserList from './pages/Userlist.jsx';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Courses from './pages/Courses.jsx';
import Home from "./pages/Home.jsx";
import Login from "./pages/login.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import Userpf from "./pages/userpf.jsx";
import Mystudent from './pages/mystudents.jsx';
import Assessment from './pages/assessment.jsx';
import AssessmentCreate from './pages/assessmentcreate.jsx';
import StudentsList from './pages/Studentlist.jsx';
import CoursesCreate from './pages/CoursesCreate.jsx';
import UserCreate from './pages/UsersCreate.jsx';
import UserNews from './pages/News.jsx';
import NewsCreate from './pages/NewsCreate.jsx';
import Bannerlist from './pages/Bannerlist.jsx';
import BannerCreate from './pages/BannerCreate.jsx';
import Orderlist from './pages/Orderlist.jsx';
import OrderCreate from './pages/OrderCreate.jsx';
import OrderDetail from './pages/orderdetail.jsx';
import TeacherScore from './pages/teacherScore.jsx';
import StudentProfile from './components/StudentProfile.jsx';
import MedicalRclist from './pages/MedicalRecordList.jsx';
import MedicalRecordCreate from './pages/MedicalRecordCreate.jsx';

import Noti from './components/Noti.jsx';
import Evalution from './pages/evaluation.jsx';
import Chatbox from './components/Chatbox.jsx';
import AdminLeave from './pages/AdminLeave.jsx';
import TeacherLeave from './pages/TeacherLeave.jsx';
import StudentLeave from './pages/StudentLeave.jsx';
// 🚀 Load MirageJS only when needed
if (import.meta.env.DEV || import.meta.env.VITE_MOCK === "true") {
  import("./mirage/server").then(({ makeServer }) => {
    makeServer(); // Start MirageJS backend
  });
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/studentlist", element: <StudentsList /> },
      { path: "/mystudents", element: <Mystudent /> },
      { path: "/assessment", element: <Assessment /> },
      { path: "/CreateAssessment", element: <AssessmentCreate /> },
      { path: "/Courses", element: <Courses /> },
      { path: "/CreateCourses", element: <CoursesCreate /> },
      { path: "/Users", element: <UserList /> },
      { path: "/Users/UsersCreate", element: <UserCreate /> },
      { path: "/Users/UsersEdit/:id", element: <UserCreate /> },
      { path: "/News", element: <UserNews /> },
      { path: "/News/create", element: <NewsCreate /> },
      { path: "/News/edit/:id", element: <NewsCreate /> },
      { path: "/Banner", element: <Bannerlist/> },
      { path: "/Banner/create", element: <BannerCreate/> },
      { path: "/Banner/edit/:id", element: <BannerCreate/> },
      { path: "/pf", element: <Userpf /> },
      { path: "/orderlist", element: <Orderlist /> },
      { path: "/orderlist/create", element: <OrderCreate /> },
       { path: "/orderdetail/:id", element: <OrderDetail /> },
         { path: "/scores", element: <TeacherScore /> },
         {path: "/StudentProfile", element: <StudentProfile /> },
           {path: "/MedicalRecord", element: <MedicalRclist /> },
    
{ path: "/MedicalRecord/create", element: <MedicalRecordCreate /> },
           {path: "/Noti", element: <Noti /> },
            {path: "/Chat", element: <Chatbox /> },
               {path: "/evaluation", element: <Evalution /> },
                {path: "/Studentleave", element: <StudentLeave /> },
                {path: "/Teacherleave", element: <TeacherLeave /> },
                {path: "/Adminleave", element: <AdminLeave /> }
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
      <PWAPrompt copyTitle='PWA' />
    </AuthProvider>
  </StrictMode>
);

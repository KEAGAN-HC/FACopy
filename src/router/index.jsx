// src/router/index.jsx
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../Pages/Auth/Login";
import Register from "../Pages/Auth/Register";
import Home from "../Pages/Dashboard/Home";
import Profile from "../Pages/Profile/profile";
import Workouts from "../Pages/Dashboard/Workouts";
import WorkoutPlanDetail from "../Pages/Dashboard/WorkoutPlanDetail";
import WorkoutProgress from "../Pages/Dashboard/WorkoutProgress";
import MyWorkouts from "../Pages/Dashboard/MyWorkouts";
import WorkoutSession from "../Pages/Dashboard/WorkoutSession";
import WorkoutSessionByDay from "../Pages/Dashboard/WorkoutSessionByDay";
import Nutrition from "../Pages/Dashboard/Nutrition";
import NutritionRecommendations from "../Pages/Dashboard/NutritionRecommendations";
import Wearables from "../Pages/Dashboard/Wearables";
import Community from "../Pages/Dashboard/Community";
import GenerateWorkout from "../Pages/Dashboard/GenerateWorkout";
import RemindersPage from "../Pages/Dashboard/RemindersPage";
import Notifications from "../Pages/Dashboard/Notifications";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer";
import PrivateRoute from "./PrivateRoute";
import Landing from "../Pages/Landing";
import { useAuth } from "../context/AuthContext";
import NotFound from "../Pages/not.found";
export default function AppRouter() {
  const { isAuthenticated } = useAuth();
  return (
    <BrowserRouter>
      <Navbar />
      <div className="min-h-screen">
        <Routes>
          {/* Rutas de autenticación */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Landing pública para visitantes */}
          <Route path="/" element={isAuthenticated ? <Home /> : <Landing />} />
          {/* Rutas privadas */}
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/workouts" element={<PrivateRoute><Workouts /></PrivateRoute>} />
          <Route path="/workouts/plans/:id" element={<PrivateRoute><WorkoutPlanDetail /></PrivateRoute>} />
          <Route path="/workouts/plans/:id/progress" element={<PrivateRoute><WorkoutProgress /></PrivateRoute>} />
          <Route path="/nutrition" element={<PrivateRoute><Nutrition /></PrivateRoute>} />
          <Route path="/nutrition/recommendations" element={<PrivateRoute><NutritionRecommendations /></PrivateRoute>} />
          <Route path="/generate-workout" element={<PrivateRoute><GenerateWorkout /></PrivateRoute>} />
          <Route path="/my-workouts" element={<PrivateRoute><MyWorkouts /></PrivateRoute>} />
          <Route path="/workouts/:id/session" element={<PrivateRoute><WorkoutSession /></PrivateRoute>} />
          <Route path="/workouts/:id/session/:day" element={<PrivateRoute><WorkoutSessionByDay /></PrivateRoute>} />
          <Route path="/reminders" element={<PrivateRoute><RemindersPage /></PrivateRoute>} />
          {/* <Route path="/wearables" element={<PrivateRoute><Wearables /></PrivateRoute>} />*/}
          <Route path="/community" element={<PrivateRoute><Community /></PrivateRoute>} />
          <Route path="/notifications" element={<PrivateRoute><Notifications /></PrivateRoute>} />


        {/* Catch-all 404 (SIEMPRE al final y sin PrivateRoute) */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}

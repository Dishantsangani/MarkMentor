import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

// Project icons
import StudentIcon from "../assets/Icons/Student.svg";
import DashboardIcon from "../assets/Icons/Dashboard.svg";
import ExamIcon from "../assets/Icons/Exam.svg";
import HomeworkIcon from "../assets/Icons/Homework.png";
import AttendanceIcon from "../assets/Icons/Attendance.png";
import MarksIcon from "../assets/Icons/Marks.png";
import BillingIcon from "../assets/Icons/Billing.svg";
import TeacherIcon from "../assets/Icons/Teacher.jpg";
import NoticeIcon from "../assets/Icons/Notice.png";

const BACKENDPORT = import.meta.env.VITE_BACKEND_PORT || "http://localhost:8080";

// Fallback sample data in case database is freshly created or empty
const SAMPLE_STATS = {
  totalStudents: 48,
  totalTeachers: 12,
  totalExams: 6,
  totalHomework: 14,
  totalFees: 52400,
  attendancePercentage: 96,
  standardDistribution: [
    { standard: 1, count: 4 },
    { standard: 2, count: 5 },
    { standard: 3, count: 3 },
    { standard: 4, count: 6 },
    { standard: 5, count: 4 },
    { standard: 6, count: 5 },
    { standard: 7, count: 4 },
    { standard: 8, count: 3 },
    { standard: 9, count: 5 },
    { standard: 10, count: 4 },
    { standard: 11, count: 3 },
    { standard: 12, count: 2 },
  ],
  recentStudents: [
    {
      _id: "s1",
      firstname: "Aarav",
      surname: "Patel",
      rollno: 101,
      standard: 10,
      grno: "GR-8901",
      subject: ["Math", "Science", "English"],
    },
    {
      _id: "s2",
      firstname: "Diya",
      surname: "Sharma",
      rollno: 102,
      standard: 9,
      grno: "GR-8902",
      subject: ["Math", "English", "History"],
    },
    {
      _id: "s3",
      firstname: "Kabir",
      surname: "Verma",
      rollno: 103,
      standard: 11,
      grno: "GR-8903",
      subject: ["Physics", "Chemistry", "Math"],
    },
    {
      _id: "s4",
      firstname: "Ananya",
      surname: "Mehta",
      rollno: 104,
      standard: 12,
      grno: "GR-8904",
      subject: ["Biology", "Chemistry", "English"],
    },
    {
      _id: "s5",
      firstname: "Rohan",
      surname: "Joshi",
      rollno: 105,
      standard: 8,
      grno: "GR-8905",
      subject: ["Science", "Math", "History"],
    },
  ],
  upcomingExams: [
    {
      examName: "Mid-Term Mathematics",
      subject: "Math",
      standard: 10,
      date: "2026-12-05",
      time: "09:30 AM",
      totalMarks: 100,
      description: "Chapters 1 to 6 - Algebra and Geometry",
    },
    {
      examName: "Science Practical Exam",
      subject: "Science",
      standard: 9,
      date: "2026-12-08",
      time: "11:00 AM",
      totalMarks: 50,
      description: "Physics Lab & Chemistry titrations",
    },
    {
      examName: "English Literature Quarterly",
      subject: "English",
      standard: 11,
      date: "2026-12-12",
      time: "10:00 AM",
      totalMarks: 80,
      description: "Poetry, Prose, and Essay Writing",
    },
  ],
  recentHomework: [
    {
      subject: "Math",
      standard: 10,
      date: "2026-11-23",
      question: "Solve quadratic exercises 4.2 questions 1 to 10 in notebook.",
    },
    {
      subject: "Science",
      standard: 9,
      date: "2026-11-24",
      question: "Draw and label human eye diagram with working mechanism.",
    },
    {
      subject: "English",
      standard: 11,
      date: "2026-11-25",
      question: "Write a 250-word book review of the assigned novel.",
    },
  ],
};

function Home() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState(null);
  const [useDemoMode, setUseDemoMode] = useState(false);

  const fetchDashboardStats = async () => {
    setLoading(true);
    setApiError(null);
    try {
      const res = await axios.get(`${BACKENDPORT}/auth/dashboard-stats`, {
        timeout: 5000,
      });

      if (res.data && res.data.success && res.data.data) {
        const d = res.data.data;
        setStats(d);
        // If the database has 0 students and 0 teachers, default to demo view so user sees rich UI
        if (d.totalStudents === 0 && d.totalTeachers === 0 && d.totalExams === 0) {
          setUseDemoMode(true);
        } else {
          setUseDemoMode(false);
        }
      } else {
        throw new Error("Invalid response from server");
      }
    } catch (err) {
      console.warn("Backend API not reachable or errored, using fallback view:", err.message);
      setApiError(err.message || "Failed to connect to dashboard API");
      setStats(SAMPLE_STATS);
      setUseDemoMode(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  // Determine current active dataset to display
  const currentStats = useDemoMode ? SAMPLE_STATS : (stats || SAMPLE_STATS);

  // Formatted date string
  const todayFormatted = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date());

  // Calculate highest class enrollment for proportional bar heights
  const maxClassCount = Math.max(
    1,
    ...(currentStats.standardDistribution || []).map((s) => s.count || 0)
  );

  return (
    <div className="min-h-screen bg-gray-50/60 pb-16">
      {/* Top Welcome Header */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-white p-6 rounded-2xl shadow-xs border border-gray-100">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#509CDB]">
                <span className="w-2 h-2 rounded-full bg-[#509CDB] animate-pulse"></span>
                MarkMentor Management
              </span>
              <span className="text-xs text-gray-500 font-medium">
                {todayFormatted}
              </span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 tracking-tight">
              Academic Dashboard
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Real-time monitoring of students, faculty, examinations, and institutional performance.
            </p>
          </div>

          {/* Action buttons & mode toggle */}
          <div className="flex items-center flex-wrap gap-3">
            {/* Demo Data Switcher */}
            <div className="flex items-center gap-2 bg-gray-100 p-1 rounded-xl text-xs font-medium">
              <button
                type="button"
                onClick={() => setUseDemoMode(false)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  !useDemoMode
                    ? "bg-white text-gray-800 shadow-xs font-semibold"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Live DB
              </button>
              <button
                type="button"
                onClick={() => setUseDemoMode(true)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  useDemoMode
                    ? "bg-[#509CDB] text-white shadow-xs font-semibold"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                Demo View
              </button>
            </div>

            {/* Refresh Button */}
            <button
              onClick={fetchDashboardStats}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 shadow-xs transition-all disabled:opacity-50"
            >
              <svg
                className={`w-4 h-4 text-gray-600 ${loading ? "animate-spin" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Refresh
            </button>

            {/* Quick Add Student Button */}
            <Link
              to="/student"
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#509CDB] hover:bg-[#4186c2] rounded-xl shadow-xs transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              Add Student
            </Link>
          </div>
        </div>

        {/* Informational banner if fallback or demo mode is active */}
        {useDemoMode && (
          <div className="mt-3 flex items-center justify-between px-4 py-2.5 bg-blue-50/80 border border-blue-200 text-blue-800 rounded-xl text-xs sm:text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-blue-600 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <span>
                <strong>Demo Preview Active:</strong> Showing interactive academic metrics & sample data. Switch to <em>"Live DB"</em> to view only records created in your database.
              </span>
            </div>
            <button
              onClick={() => setUseDemoMode(false)}
              className="underline font-semibold ml-2 text-blue-700 hover:text-blue-900"
            >
              Show Live
            </button>
          </div>
        )}
      </div>

      {/* KPI Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {/* 1. Total Students */}
        <Link
          to="/student"
          className="group relative bg-white p-5 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Students
            </span>
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-[#509CDB] group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-gray-800 tracking-tight">
              {loading ? "..." : currentStats.totalStudents}
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <span className="text-xs text-gray-500 font-medium">Total Enrolled</span>
              <span className="text-xs font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                View All →
              </span>
            </div>
          </div>
        </Link>

        {/* 2. Total Teachers */}
        <Link
          to="/teacher"
          className="group relative bg-white p-5 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md hover:border-purple-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Faculty
            </span>
            <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-gray-800 tracking-tight">
              {loading ? "..." : currentStats.totalTeachers}
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <span className="text-xs text-gray-500 font-medium">Teachers & Staff</span>
              <span className="text-xs font-semibold text-purple-600 group-hover:translate-x-0.5 transition-transform">
                Manage →
              </span>
            </div>
          </div>
        </Link>

        {/* 3. Total Exams */}
        <Link
          to="/exams"
          className="group relative bg-white p-5 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md hover:border-amber-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Exams
            </span>
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-gray-800 tracking-tight">
              {loading ? "..." : currentStats.totalExams}
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <span className="text-xs text-gray-500 font-medium">Scheduled Tests</span>
              <span className="text-xs font-semibold text-amber-600 group-hover:translate-x-0.5 transition-transform">
                Schedule →
              </span>
            </div>
          </div>
        </Link>

        {/* 4. Homework Tasks */}
        <Link
          to="/homework"
          className="group relative bg-white p-5 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Homework
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-gray-800 tracking-tight">
              {loading ? "..." : currentStats.totalHomework}
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <span className="text-xs text-gray-500 font-medium">Active Tasks</span>
              <span className="text-xs font-semibold text-emerald-600 group-hover:translate-x-0.5 transition-transform">
                Assign →
              </span>
            </div>
          </div>
        </Link>

        {/* 5. Fees Collected */}
        <Link
          to="/fees"
          className="group relative bg-white p-5 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md hover:border-rose-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Fees Collected
            </span>
            <div className="w-10 h-10 rounded-xl bg-rose-50 flex items-center justify-center text-rose-600 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-2xl lg:text-3xl font-extrabold text-gray-800 tracking-tight truncate">
              {loading ? "..." : `₹${(currentStats.totalFees || 0).toLocaleString()}`}
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <span className="text-xs text-gray-500 font-medium">Billing Records</span>
              <span className="text-xs font-semibold text-rose-600 group-hover:translate-x-0.5 transition-transform">
                Details →
              </span>
            </div>
          </div>
        </Link>

        {/* 6. Attendance Rate */}
        <Link
          to="/attendance"
          className="group relative bg-white p-5 rounded-2xl border border-gray-100 shadow-xs hover:shadow-md hover:border-cyan-300 transition-all flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Attendance
            </span>
            <div className="w-10 h-10 rounded-xl bg-cyan-50 flex items-center justify-center text-cyan-600 group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-gray-800 tracking-tight">
              {loading ? "..." : `${currentStats.attendancePercentage}%`}
            </div>
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
              <span className="text-xs text-gray-500 font-medium">Avg Presence</span>
              <span className="text-xs font-semibold text-cyan-600 group-hover:translate-x-0.5 transition-transform">
                Take Now →
              </span>
            </div>
          </div>
        </Link>
      </div>

      {/* Quick Actions Shortcuts */}
      <div className="mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#509CDB]"></span>
            Quick Institutional Actions
          </h2>
          <span className="text-xs text-gray-400 font-medium">One-click workflows</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <Link
            to="/student"
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-blue-50/60 hover:bg-blue-100/70 text-[#509CDB] transition-all group border border-blue-100"
          >
            <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <span className="text-xl">🎓</span>
            </div>
            <span className="text-xs font-semibold text-gray-700 text-center">New Student</span>
          </Link>

          <Link
            to="/teacher"
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-purple-50/60 hover:bg-purple-100/70 text-purple-600 transition-all group border border-purple-100"
          >
            <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <span className="text-xl">👨‍🏫</span>
            </div>
            <span className="text-xs font-semibold text-gray-700 text-center">Add Teacher</span>
          </Link>

          <Link
            to="/exams"
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-amber-50/60 hover:bg-amber-100/70 text-amber-600 transition-all group border border-amber-100"
          >
            <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <span className="text-xl">📝</span>
            </div>
            <span className="text-xs font-semibold text-gray-700 text-center">Schedule Exam</span>
          </Link>

          <Link
            to="/attendance"
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-cyan-50/60 hover:bg-cyan-100/70 text-cyan-600 transition-all group border border-cyan-100"
          >
            <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <span className="text-xl">📋</span>
            </div>
            <span className="text-xs font-semibold text-gray-700 text-center">Attendance</span>
          </Link>

          <Link
            to="/marks"
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-emerald-50/60 hover:bg-emerald-100/70 text-emerald-600 transition-all group border border-emerald-100"
          >
            <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <span className="text-xl">🎯</span>
            </div>
            <span className="text-xs font-semibold text-gray-700 text-center">Enter Marks</span>
          </Link>

          <Link
            to="/fees"
            className="flex flex-col items-center justify-center p-4 rounded-xl bg-rose-50/60 hover:bg-rose-100/70 text-rose-600 transition-all group border border-rose-100"
          >
            <div className="w-10 h-10 rounded-xl bg-white shadow-xs flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <span className="text-xl">💳</span>
            </div>
            <span className="text-xs font-semibold text-gray-700 text-center">Collect Fees</span>
          </Link>
        </div>
      </div>

      {/* Class / Standard Distribution Visualizer */}
      <div className="mb-8 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
          <div>
            <h2 className="text-lg font-bold text-gray-800">
              Student Enrollment by Standard
            </h2>
            <p className="text-xs text-gray-500">
              Distribution of enrolled students across Classes 1 through 12
            </p>
          </div>
          <div className="text-xs font-medium text-gray-500 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            Total Classes: <strong>12 Standards</strong>
          </div>
        </div>

        {/* Standard distribution bars */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3">
          {(currentStats.standardDistribution || []).map((item) => {
            const percentage = Math.round((item.count / maxClassCount) * 100);
            return (
              <div
                key={item.standard}
                className="flex flex-col items-center p-3 rounded-xl bg-gray-50/80 border border-gray-100 hover:border-blue-200 hover:bg-blue-50/30 transition-all"
              >
                <span className="text-xs font-semibold text-gray-500 mb-1">
                  Std {item.standard}
                </span>
                <span className="text-lg font-bold text-gray-800 mb-2">
                  {item.count}
                </span>
                {/* Visual bar */}
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#509CDB] h-full rounded-full transition-all duration-500"
                    style={{ width: `${Math.max(12, percentage)}%` }}
                  ></div>
                </div>
                <span className="text-[10px] text-gray-400 mt-1.5 font-medium">
                  {item.count === 1 ? "1 student" : `${item.count} students`}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two Column Grid: Upcoming Exams & Recent Enrollments */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Left Column: Upcoming Exams */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 font-bold">
                  📝
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-800">
                    Upcoming Examinations
                  </h3>
                  <p className="text-xs text-gray-500">Timetable & assessment dates</p>
                </div>
              </div>
              <Link
                to="/exams"
                className="text-xs font-semibold text-[#509CDB] hover:underline"
              >
                Manage Exams →
              </Link>
            </div>

            {/* List of upcoming exams */}
            <div className="space-y-3">
              {(currentStats.upcomingExams || []).length > 0 ? (
                currentStats.upcomingExams.map((exam, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-amber-50/30 hover:border-amber-200 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-100 text-amber-800">
                          {exam.subject || "General"}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-blue-100 text-blue-800">
                          Standard {exam.standard}
                        </span>
                        <span className="text-xs text-gray-400">
                          Marks: {exam.totalMarks}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-gray-800">
                        {exam.examName}
                      </h4>
                      {exam.description && (
                        <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                          {exam.description}
                        </p>
                      )}
                    </div>
                    <div className="sm:text-right shrink-0">
                      <div className="text-xs font-semibold text-gray-700">
                        📅 {exam.date ? new Date(exam.date).toLocaleDateString() : "TBA"}
                      </div>
                      <div className="text-[11px] text-gray-500">
                        ⏰ {exam.time || "Morning Session"}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-400 text-sm">
                  <p>No upcoming exams scheduled.</p>
                  <Link
                    to="/exams"
                    className="inline-block mt-2 text-xs font-semibold text-[#509CDB] hover:underline"
                  >
                    + Schedule New Exam
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span>Showing latest active exam schedules</span>
            <Link to="/exams" className="font-semibold text-gray-700 hover:text-[#509CDB]">
              View All Schedules
            </Link>
          </div>
        </div>

        {/* Right Column: Recent Student Enrollments */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#509CDB] font-bold">
                  🎓
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-800">
                    Recent Student Enrollments
                  </h3>
                  <p className="text-xs text-gray-500">Latest registered pupils</p>
                </div>
              </div>
              <Link
                to="/student"
                className="text-xs font-semibold text-[#509CDB] hover:underline"
              >
                All Students →
              </Link>
            </div>

            {/* List of recent students */}
            <div className="space-y-3">
              {(currentStats.recentStudents || []).length > 0 ? (
                currentStats.recentStudents.map((st, idx) => {
                  const fullName = `${st.firstname || ""} ${st.surname || ""}`.trim();
                  const initials =
                    (st.firstname?.[0] || "") + (st.surname?.[0] || "") || "ST";
                  return (
                    <div
                      key={st._id || idx}
                      className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-blue-50/30 hover:border-blue-200 transition-all flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#509CDB]/15 text-[#509CDB] font-bold text-xs flex items-center justify-center">
                          {initials.toUpperCase()}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-gray-800">
                            {fullName || "Student Record"}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                            <span>Roll: {st.rollno}</span>
                            <span>•</span>
                            <span>GR: {st.grno}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-[#509CDB]">
                          Standard {st.standard}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8 text-gray-400 text-sm">
                  <p>No students found in the database.</p>
                  <Link
                    to="/student"
                    className="inline-block mt-2 text-xs font-semibold text-[#509CDB] hover:underline"
                  >
                    + Register First Student
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
            <span>Enrolled across active standards</span>
            <Link to="/student" className="font-semibold text-gray-700 hover:text-[#509CDB]">
              Open Student Directory
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Homework & Notice Board Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Cols: Homework & Coursework */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 font-bold">
                📚
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-800">
                  Recent Coursework & Homework
                </h3>
                <p className="text-xs text-gray-500">Daily assignments and question sheets</p>
              </div>
            </div>
            <Link
              to="/homework"
              className="text-xs font-semibold text-[#509CDB] hover:underline"
            >
              All Homework →
            </Link>
          </div>

          <div className="space-y-3">
            {(currentStats.recentHomework || []).length > 0 ? (
              currentStats.recentHomework.map((hw, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-emerald-50/20 transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                        {hw.subject}
                      </span>
                      <span className="text-xs font-medium text-gray-600">
                        Standard {hw.standard}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400">
                      📅 {hw.date ? new Date(hw.date).toLocaleDateString() : "Current"}
                    </span>
                  </div>
                  <p className="text-xs text-gray-700 font-medium">
                    {hw.question}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-6 text-gray-400 text-xs">
                No recent homework assignments posted.
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Col: Institutional Notices & Highlights */}
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-lg">📢</span>
                <h3 className="text-base font-bold text-gray-800">
                  Notices & Bulletins
                </h3>
              </div>
              <Link to="/notice" className="text-xs font-semibold text-[#509CDB] hover:underline">
                Notice Board →
              </Link>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-blue-50/50 border border-blue-100">
                <div className="font-bold text-blue-900 mb-1">
                  Quarterly Exam Assessment
                </div>
                <p className="text-blue-700 leading-relaxed">
                  Teachers are requested to verify student marks in the Marks module prior to final report generation.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-100">
                <div className="font-bold text-amber-900 mb-1">
                  Fee Collection Drive
                </div>
                <p className="text-amber-700 leading-relaxed">
                  Automated receipts and billing updates are enabled for current academic term fee submissions.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-purple-50/50 border border-purple-100">
                <div className="font-bold text-purple-900 mb-1">
                  Faculty Staff Meeting
                </div>
                <p className="text-purple-700 leading-relaxed">
                  Monthly curriculum evaluation scheduled for this Friday in the academic hall.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-gray-100 text-center">
            <Link
              to="/notice"
              className="text-xs font-semibold text-[#509CDB] hover:underline"
            >
              Post an Announcement →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

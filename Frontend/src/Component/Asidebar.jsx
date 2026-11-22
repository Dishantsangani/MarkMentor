import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

// Icons
import logo from "../assets/Ellipse.png";
import Dashboard from "../assets/Icons/Dashboard.svg";
import Exams from "../assets/Icons/Exam.svg";
import Billing from "../assets/Icons/Billing.svg";
import Notice from "../assets/Icons/Notice.png";
import Attendance from "../assets/Icons/Attendance.png";
import Homework from "../assets/Icons/Homework.png";
import Marks from "../assets/Icons/Marks.png";
import Report from "../assets/Icons/Report.png";
import Student from "../assets/Icons/Student.svg";
import Teacher from "../assets/Icons/Teacher.jpg";
import Salary from "../assets/Icons/Salary.png";

function Asidebar({ closeSidebar }) {
  const location = useLocation();
  const currentPath = location.pathname;

  // Auto-expand student dropdown if currently on a student-related page
  const isStudentActive =
    currentPath === "/student" ||
    currentPath === "/marks" ||
    currentPath === "/report" ||
    currentPath === "/attendance" ||
    currentPath === "/homework" ||
    currentPath === "/fees";

  // Auto-expand teacher dropdown if on a teacher-related page
  const isTeacherActive = currentPath === "/teacher" || currentPath === "/salary";

  const [isDropdownOpen, setIsDropdownOpen] = useState(isStudentActive);
  const [techermodel, setTechermodel] = useState(isTeacherActive);

  // Sync dropdown state when path changes
  useEffect(() => {
    if (isStudentActive) setIsDropdownOpen(true);
    if (isTeacherActive) setTechermodel(true);
  }, [currentPath]);

  const handleLinkClick = () => {
    if (closeSidebar) closeSidebar();
  };

  return (
    <aside className="flex flex-col h-full w-64 bg-[#152259] text-white border-r border-[#1e2f75] shadow-lg select-none">
      {/* Top Logo and Header */}
      <div className="flex flex-col items-center pt-6 pb-4 px-4 relative shrink-0">
        {/* Mobile Close Button */}
        {closeSidebar && (
          <button
            onClick={closeSidebar}
            className="lg:hidden absolute top-4 right-4 p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        <img className="w-20 h-16 rounded-xl object-contain bg-white/10 p-1 shadow-inner" src={logo} alt="Logo" />
        <p className="mt-2.5 text-center font-bold text-lg tracking-wide text-white">Markmentor</p>
        <span className="text-[11px] text-blue-300/80 font-medium">Education ERP Portal</span>
        <hr className="w-40 border-t border-blue-500/40 rounded mt-3" />
      </div>

      {/* Navigation Links with its own scroll container */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 custom-sidebar-scroll">
        <nav className="space-y-1">
          {/* Dashboard */}
          <Link
            to="/"
            onClick={handleLinkClick}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
              currentPath === "/"
                ? "bg-[#509CDB] text-white shadow-sm font-semibold"
                : "text-gray-200 hover:bg-white/10 hover:text-white font-medium"
            }`}
          >
            <img src={Dashboard} alt="Dashboard" className="w-5 h-5 shrink-0" />
            <span className="text-sm">Dashboard</span>
          </Link>

          {/* Student with Expandable Submenu */}
          <div>
            <div
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
                currentPath === "/student"
                  ? "bg-[#509CDB] text-white shadow-sm font-semibold"
                  : isStudentActive
                  ? "bg-white/10 text-white font-semibold"
                  : "text-gray-200 hover:bg-white/10 hover:text-white font-medium"
              }`}
            >
              <Link
                to="/student"
                onClick={handleLinkClick}
                className="flex items-center gap-3 flex-1"
              >
                <img src={Student} alt="Student" className="w-5 h-5 shrink-0" />
                <span className="text-sm">Student</span>
              </Link>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setIsDropdownOpen(!isDropdownOpen);
                }}
                className="p-1 rounded hover:bg-white/20 text-gray-300 hover:text-white transition-transform"
                aria-label="Toggle student submenu"
              >
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Student Dropdown items */}
            {isDropdownOpen && (
              <div className="ml-4 pl-3 border-l border-blue-500/30 mt-1 space-y-1 py-1">
                <Link
                  to="/marks"
                  onClick={handleLinkClick}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                    currentPath === "/marks"
                      ? "bg-[#509CDB] text-white font-semibold"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <img src={Marks} alt="Marks" className="w-4 h-4 rounded-full" />
                  <span>Marks</span>
                </Link>
                <Link
                  to="/report"
                  onClick={handleLinkClick}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                    currentPath === "/report"
                      ? "bg-[#509CDB] text-white font-semibold"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <img src={Report} alt="Report" className="w-4 h-4" />
                  <span>Report</span>
                </Link>
                <Link
                  to="/attendance"
                  onClick={handleLinkClick}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                    currentPath === "/attendance"
                      ? "bg-[#509CDB] text-white font-semibold"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <img src={Attendance} alt="Attendance" className="w-4 h-4" />
                  <span>Attendance</span>
                </Link>
                <Link
                  to="/homework"
                  onClick={handleLinkClick}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                    currentPath === "/homework"
                      ? "bg-[#509CDB] text-white font-semibold"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <img src={Homework} alt="Homework" className="w-4 h-4" />
                  <span>Home Work</span>
                </Link>
                <Link
                  to="/fees"
                  onClick={handleLinkClick}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                    currentPath === "/fees"
                      ? "bg-[#509CDB] text-white font-semibold"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                    />
                  </svg>
                  <span>Fees</span>
                </Link>
              </div>
            )}
          </div>

          {/* Exams */}
          <Link
            to="/exams"
            onClick={handleLinkClick}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
              currentPath === "/exams"
                ? "bg-[#509CDB] text-white shadow-sm font-semibold"
                : "text-gray-200 hover:bg-white/10 hover:text-white font-medium"
            }`}
          >
            <img src={Exams} alt="Exams" className="w-5 h-5 shrink-0" />
            <span className="text-sm">Exams</span>
          </Link>

          {/* Teacher with Expandable Submenu */}
          <div>
            <div
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all cursor-pointer ${
                currentPath === "/teacher"
                  ? "bg-[#509CDB] text-white shadow-sm font-semibold"
                  : isTeacherActive
                  ? "bg-white/10 text-white font-semibold"
                  : "text-gray-200 hover:bg-white/10 hover:text-white font-medium"
              }`}
            >
              <Link
                to="/teacher"
                onClick={handleLinkClick}
                className="flex items-center gap-3 flex-1"
              >
                <img src={Teacher} alt="Teacher" className="w-5 h-5 rounded-full shrink-0 object-cover" />
                <span className="text-sm">Teacher</span>
              </Link>
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setTechermodel(!techermodel);
                }}
                className="p-1 rounded hover:bg-white/20 text-gray-300 hover:text-white transition-transform"
                aria-label="Toggle teacher submenu"
              >
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${
                    techermodel ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>

            {/* Teacher Dropdown item */}
            {techermodel && (
              <div className="ml-4 pl-3 border-l border-blue-500/30 mt-1 space-y-1 py-1">
                <Link
                  to="/salary"
                  onClick={handleLinkClick}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                    currentPath === "/salary"
                      ? "bg-[#509CDB] text-white font-semibold"
                      : "text-gray-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <img src={Salary} alt="Salary" className="w-4 h-4 rounded-full" />
                  <span>Salary</span>
                </Link>
              </div>
            )}
          </div>

          {/* Billing */}
          <Link
            to="/billing"
            onClick={handleLinkClick}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
              currentPath === "/billing"
                ? "bg-[#509CDB] text-white shadow-sm font-semibold"
                : "text-gray-200 hover:bg-white/10 hover:text-white font-medium"
            }`}
          >
            <img src={Billing} alt="Billing" className="w-5 h-5 shrink-0" />
            <span className="text-sm">Billing</span>
          </Link>

          {/* Notice */}
          <Link
            to="/notice"
            onClick={handleLinkClick}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
              currentPath === "/notice"
                ? "bg-[#509CDB] text-white shadow-sm font-semibold"
                : "text-gray-200 hover:bg-white/10 hover:text-white font-medium"
            }`}
          >
            <img src={Notice} alt="Notice" className="w-5 h-5 shrink-0" />
            <span className="text-sm">Notice</span>
          </Link>
        </nav>
      </div>

      {/* Footer Info in Sidebar */}
      <div className="p-3 border-t border-[#1e2f75] shrink-0 text-center">
        <p className="text-[11px] text-blue-300/70">MarkMentor v2.0</p>
      </div>
    </aside>
  );
}

export default Asidebar;

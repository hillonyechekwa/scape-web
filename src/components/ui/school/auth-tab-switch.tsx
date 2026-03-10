// "use client"

// import { User, Building2 } from "lucide-react"

// const AuthTabSwitch = ({ userType, setUserType, page }) => {
//   return (
//     <div className="flex gap-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-1">
//       <button
//         onClick={() => setUserType("student")}
//         className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
//           userType === "student"
//             ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg"
//             : "text-slate-400 hover:text-slate-300"
//         }`}
//       >
//         <User className="w-4 h-4" />
//         <span className="hidden sm:inline">Student</span>
//       </button>
//       <button
//         onClick={() => setUserType("school")}
//         className={`flex-1 py-2 px-4 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
//           userType === "school"
//             ? "bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-lg"
//             : "text-slate-400 hover:text-slate-300"
//         }`}
//       >
//         <Building2 className="w-4 h-4" />
//         <span className="hidden sm:inline">School</span>
//       </button>
//     </div>
//   )
// }

// export default AuthTabSwitch

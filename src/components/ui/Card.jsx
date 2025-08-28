export default function Card({ children }) {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
      {children}
    </div>
  );
}

// const AnimatedCard = ({ children, className = '' }) => {
//   return (
//     <div className={`
//       relative overflow-hidden rounded-xl p-6
//       bg-gradient-to-br from-violet-600 via-fuchsia-500 to-indigo-600
//       before:absolute before:inset-0 before:bg-gradient-to-tl
//       before:from-cyan-400 before:via-purple-500 before:to-pink-500
//       before:opacity-75 before:animate-pulse
//       after:absolute after:inset-0 after:bg-gradient-to-r
//       after:from-orange-400 after:via-rose-500 after:to-violet-600
//       after:opacity-60 after:animate-bounce
//       shadow-2xl shadow-purple-500/25
//       ${className}
//     `}>
//       {/* Glassmorphism overlay */}
//       <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]" />

//       {/* Content container */}
//       <div className="relative z-10 text-white">
//         {children}
//       </div>
//     </div>
//   );
// };

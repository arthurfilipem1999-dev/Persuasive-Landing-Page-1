import { motion } from "framer-motion";

export function PhoneMockup() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50, rotate: -5 }}
      whileInView={{ opacity: 1, y: 0, rotate: -5 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative mx-auto w-[300px] h-[600px] bg-black rounded-[3rem] border-8 border-gray-800 shadow-2xl overflow-hidden z-10 rotate-[-5deg] hover:rotate-0 transition-transform duration-500"
    >
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-32 bg-black rounded-b-2xl z-20"></div>
      
      {/* Screen Content */}
      <div className="w-full h-full bg-gradient-to-b from-slate-900 to-slate-800 flex flex-col text-white">
        
        {/* Status Bar */}
        <div className="h-8 w-full flex justify-between items-center px-6 text-xs font-medium pt-1">
          <span>9:41</span>
          <div className="flex gap-1">
            <div className="w-4 h-2.5 bg-white rounded-sm"></div>
            <div className="w-0.5 h-2.5 bg-white/30 rounded-sm"></div>
          </div>
        </div>

        {/* App Header */}
        <div className="px-6 py-4 flex justify-between items-center">
          <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center font-bold">Q</div>
          <div className="text-sm font-bold tracking-wide">QUIZMASTER</div>
          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-full"></div>
          </div>
        </div>

        {/* Quiz Card */}
        <div className="flex-1 px-4 py-6 flex flex-col gap-4">
          <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-lg">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider mb-2 block">Questão 14/400</span>
            <h3 className="text-xl font-bold leading-tight mb-6">Qual é a capital da Austrália?</h3>
            
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-xs">A</div>
                <span className="text-sm">Sydney</span>
              </div>
              <div className="p-4 rounded-xl bg-green-500/20 border border-green-500 text-green-400 font-medium cursor-pointer flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-green-500 text-black flex items-center justify-center text-xs font-bold">B</div>
                <span className="text-sm">Canberra</span>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-pointer flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border border-white/30 flex items-center justify-center text-xs">C</div>
                <span className="text-sm">Melbourne</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-4 shadow-lg mt-auto">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold opacity-80">SEU RANKING</span>
              <span className="text-xs font-bold bg-white/20 px-2 py-0.5 rounded text-white">TOP 5%</span>
            </div>
            <div className="text-2xl font-black">#42 Global</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

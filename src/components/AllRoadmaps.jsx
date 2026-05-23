import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, Layout, Database, Server, Smartphone, ArrowRight, Shield, Cpu, Bug, PenTool } from 'lucide-react';

const fullData = [
  { title: "Backend Developer", time: "3–6 tháng", skills: 10, desc: "Node.js, Express, REST API, SQL, caching, authentication và deployment cơ bản.", icon: <Server size={24} /> },
  { title: "Frontend Developer", time: "4–6 tháng", skills: 12, desc: "HTML/CSS, JavaScript, React, state management, responsive design và hiệu năng web.", icon: <Layout size={24} /> },
  { title: "Data Engineer", time: "5–8 tháng", skills: 11, desc: "Python, SQL, ETL pipeline, data warehouse, Apache Spark và visualization cơ bản.", icon: <Database size={24} /> },
  { title: "DevOps Engineer", time: "6–9 tháng", skills: 13, desc: "Linux, Docker, CI/CD, Kubernetes cơ bản, monitoring và cloud (AWS/GCP).", icon: <Terminal size={24} /> },
  { title: "Mobile Developer", time: "4–7 tháng", skills: 11, desc: "React Native hoặc Flutter, mobile UX, API integration, push notification và App Store.", icon: <Smartphone size={24} /> },
  { title: "AI/ML Engineer", time: "6–10 tháng", skills: 14, desc: "Python, Math (Đại số & Xác suất), Machine Learning, Deep Learning (TensorFlow/PyTorch).", icon: <Cpu size={24} /> },
  { title: "Cyber Security", time: "6–12 tháng", skills: 15, desc: "Network security, CEH, Pentesting, Cryptography, OWASP top 10 và bảo mật ứng dụng.", icon: <Shield size={24} /> },
  { title: "QA / Tester", time: "2–4 tháng", skills: 8, desc: "Manual testing, Automation test (Selenium, Cypress), API testing, Agile/Scrum.", icon: <Bug size={24} /> },
  { title: "UI/UX Designer", time: "3–5 tháng", skills: 9, desc: "Figma, Wireframing, Prototyping, User Research, Design System và nguyên lý thị giác.", icon: <PenTool size={24} /> },
];

function AllRoadmaps() {
  const navigate = useNavigate();
  const [isAnimate, setIsAnimate] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const animationTimeout = setTimeout(() => {
      setIsAnimate(true);
    }, 50);
    return () => clearTimeout(animationTimeout);
  }, []);

  // ── ĐIỀU HƯỚNG CHUẨN ĐỒNG BỘ VỚI APP.JSX ──
  const goToHowItWorks = () => navigate('/');
  const goToUploadCV = () => navigate('/upload'); // ✅ Đã sửa thành /upload để khớp chuẩn với hệ thống
  const goToLogin = () => navigate('/login');
  const goToRegister = () => navigate('/register');

  const handleRoadmapClick = (roleTitle) => {
    const mockData = {
      role: roleTitle,
      skills: [], 
      missing: [
        "internet", "linux", "git", "nodejs", "restapi", 
        "sql", "nosql", "auth", "docker", "redis",
        "html", "css", "react", "python", "figma"
      ]
    };
    localStorage.setItem("devpath_analysis_result", JSON.stringify(mockData));
    navigate("/roadmap");
  };

  return (
    <div className="bg-[#0b0e14] min-h-screen flex flex-col text-white font-sans selection:bg-[#00E5FF]/30">
      
      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 bg-[#0b0e14]/90 backdrop-blur-md border-b border-white/[0.02]">
        <div className="max-w-[1400px] mx-auto px-6 h-24 flex items-center justify-between">
          <div className="flex items-center gap-1 cursor-pointer" onClick={goToHowItWorks}>
            <span className="text-[26px] font-bold tracking-tight text-white">DevPath</span>
            <span className="text-[26px] font-bold tracking-tight text-[#00E5FF]">AI</span>
          </div>

          <div className="flex items-center gap-8 md:gap-10">
            <nav className="hidden md:flex items-center gap-8 text-[15px] font-medium text-white/50">
              <span onClick={goToHowItWorks} className="hover:text-white cursor-pointer transition-colors">
                Cách hoạt động
              </span>
              <span className="text-white cursor-pointer font-semibold">
                Lộ trình
              </span>
              <span onClick={goToUploadCV} className="hover:text-white cursor-pointer transition-colors">
                Phân tích CV
              </span>
            </nav>

            <button 
              onClick={goToLogin}
              className="px-6 py-2.5 bg-[#00E5FF] text-black text-[15px] font-bold rounded-lg hover:bg-[#00E5FF]/90 transition-colors"
            >
              Đăng nhập
            </button>
          </div>
        </div>
      </header>

      {/* ── MAIN CONTENT ── */}
      <main 
        className={`flex-grow w-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform ${
          isAnimate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="mb-14">
            <h1 className="text-[40px] md:text-[48px] font-bold tracking-tight mb-4">
              Khám phá <span className="text-[#00E5FF]">Tất Cả Lộ Trình</span>
            </h1>
            <p className="text-white/40 text-[15px] max-w-2xl leading-relaxed">
              Hệ thống lộ trình phát triển năng lực IT toàn diện từ DevPath, được tinh chỉnh dựa trên dữ liệu tuyển dụng thực tế.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fullData.map((r, i) => (
              <div 
                key={i} 
                onClick={() => handleRoadmapClick(r.title)}
                className="group bg-[#11141c] p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-all duration-300 cursor-pointer relative flex flex-col min-h-[320px]"
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-white/40 mb-6">
                  {r.icon}
                </div>
                <h3 className="font-bold text-[22px] mb-3 text-white">{r.title}</h3>
                <p className="text-white/40 text-[15px] leading-relaxed mb-8 flex-grow">{r.desc}</p>
                <div className="flex items-center gap-3">
                  <span className="px-4 py-1.5 text-[#00E5FF] text-[12px] font-semibold rounded-full border border-[#00E5FF]/30">{r.skills} kỹ năng</span>
                  <span className="px-4 py-1.5 text-[#ff2e93] text-[12px] font-semibold rounded-full border border-[#ff2e93]/30">{r.time}</span>
                </div>
                <div className="absolute top-8 right-8 text-white/20 group-hover:text-white/60 transition-colors">
                  <ArrowRight size={18} className="-rotate-45" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-white/[0.02] bg-[#0b0e14] pt-16 pb-8 mt-auto">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <div className="flex items-center gap-1 mb-4">
                <span className="text-2xl font-bold tracking-tight text-white">DevPath</span>
                <span className="text-2xl font-bold tracking-tight text-[#00E5FF]">AI</span>
              </div>
              <p className="text-white/40 text-[14px] leading-relaxed">Định hình sự nghiệp IT của bạn thông qua AI.</p>
            </div>
            
            <div>
              <h4 className="text-white text-sm font-semibold mb-5">Hệ sinh thái</h4>
              <ul className="space-y-3 text-[14px] text-white/40">
                <li onClick={goToHowItWorks} className="hover:text-white cursor-pointer transition-colors w-fit">Cách hoạt động</li>
                <li className="text-white font-medium cursor-default w-fit">Lộ trình</li>
                <li onClick={goToUploadCV} className="hover:text-white cursor-pointer transition-colors w-fit">Phân tích CV</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-sm font-semibold mb-5">Tài khoản</h4>
              <ul className="space-y-3 text-[14px] text-white/40">
                <li onClick={goToLogin} className="hover:text-white cursor-pointer transition-colors w-fit">Đăng nhập</li>
                <li onClick={goToRegister} className="hover:text-white cursor-pointer transition-colors w-fit">Đăng ký thành viên</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white text-sm font-semibold mb-5">Kết nối</h4>
              <ul className="space-y-3 text-[14px] text-white/40">
                <li className="hover:text-white cursor-pointer transition-colors w-fit">Về chúng tôi</li>
                <li className="hover:text-white cursor-pointer transition-colors w-fit">Liên hệ</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/[0.02] pt-8 flex flex-col md:flex-row items-center justify-between text-[13px] text-white/30">
            <p>© {new Date().getFullYear()} DevPath AI. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <span className="hover:text-white cursor-pointer transition-colors">Điều khoản sử dụng</span>
              <span className="hover:text-white cursor-pointer transition-colors">Chính sách bảo mật</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default AllRoadmaps;
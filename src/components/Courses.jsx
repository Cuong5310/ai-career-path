import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Award, Star, Search, Filter, ChevronLeft, GraduationCap } from 'lucide-react';

function Courses() {
  const navigate = useNavigate();
  const [isAnimate, setIsAnimate] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [roleName, setRoleName] = useState('Chuyên viên Công nghệ');

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsAnimate(true);

    // ĐỒNG BỘ DỮ LIỆU: Ưu tiên đọc key được cấu hình từ trang SkillGap, nếu không có mới lùi về đọc skill_gap_result
    const recommendedRole = localStorage.getItem("courses_recommended_role");
    if (recommendedRole) {
      setRoleName(recommendedRole);
    } else {
      const localGapData = localStorage.getItem("skill_gap_result");
      if (localGapData) {
        const parsed = JSON.parse(localGapData);
        if (parsed.role) setRoleName(parsed.role);
      }
    }
  }, []);

  // Danh sách khóa học mẫu được AI tối ưu hóa dựa trên các khoảng cách kỹ năng (Skill Gap)
  const recommendedCourses = [
    {
      id: 1,
      title: "Chinh phục Cơ sở dữ liệu SQL từ Zero đến Hero",
      provider: "Coursera (Stanford University)",
      duration: "45 giờ",
      rating: 4.8,
      reviews: 1240,
      level: "Cơ bản - Nâng cao",
      type: "database",
      tag: "Lấp khoảng trống SQL",
      image: "⚡",
      link: "#"
    },
    {
      id: 2,
      title: "Xây dựng Hệ thống Microservices chuyên sâu với Node.js & Docker",
      provider: "Udemy (Bởi Maximillian)",
      duration: "32 giờ",
      rating: 4.9,
      reviews: 3150,
      level: "Nâng cao",
      type: "cloud",
      tag: "Trọng tâm Docker & Redis",
      image: "🐳",
      link: "#"
    },
    {
      id: 3,
      title: "Kiến thức Bảo mật toàn diện: JWT, OAuth2 & Khóa mã hóa",
      provider: "Pluralsight",
      duration: "18 giờ",
      rating: 4.7,
      reviews: 820,
      level: "Trung cấp",
      type: "security",
      tag: "Lấp khoảng trống Auth",
      image: "🔐",
      link: "#"
    },
    {
      id: 4,
      title: "Thiết kế và Tối ưu hóa kiến trúc RESTful API chuẩn Enterprise",
      provider: "edX (Linux Foundation)",
      duration: "25 giờ",
      rating: 4.6,
      reviews: 640,
      level: "Trung cấp",
      type: "api",
      tag: "Bồi dưỡng REST API",
      image: "🔌",
      link: "#"
    }
  ];

  const filteredCourses = selectedFilter === 'all' 
    ? recommendedCourses 
    : recommendedCourses.filter(c => c.type === selectedFilter);

  return (
    <div className="relative min-h-screen bg-[#070b14] p-6 text-white font-sans antialiased bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#0d1b33] via-[#070b14] to-[#070b14]">
      
      <div className={`mx-auto max-w-5xl transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform ${
        isAnimate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}>
        
        {/* Header trang */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs font-bold text-[#00e5ff] uppercase tracking-wider mb-2">
            <GraduationCap size={14} />
            <span>AI Smart Learning Recommendation</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Gợi Ý <span className="bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] bg-clip-text text-transparent">Khóa Học Thông Minh</span>
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Hệ thống AI đối chiếu các kỹ năng bạn còn thiếu của vị trí <span className="text-white font-semibold">{roleName}</span> để đề xuất các khóa học tối ưu nhất.
          </p>
        </div>

        {/* ── THANH LUỒNG TRẠNG THÁI ỨNG DỤNG (ĐÃ ĐỒNG BỘ MÀU SẮC ĐÚNG LUỒNG BƯỚC 4) ── */}
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-6 pb-4 border-b border-gray-800/40">
          <span className="opacity-40">1. Làm bài đánh giá</span>
          <ArrowRight size={10} className="text-gray-600" />
          <span className="opacity-40">2. Đề xuất lộ trình nghề nghiệp</span>
          <ArrowRight size={10} className="text-gray-600" />
          <span className="opacity-40">3. Phân tích Khoảng cách kỹ năng</span>
          <ArrowRight size={10} className="text-gray-600" />
          <span className="text-[#00e5ff]">4. Gợi ý khóa học</span>
        </div>

        {/* Thanh Bộ lọc thông minh */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 sm:pb-0">
            <button 
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${selectedFilter === 'all' ? 'bg-[#00e5ff] text-black shadow-[0_0_12px_rgba(0,229,255,0.2)]' : 'bg-[#0d1527] border border-gray-800 text-gray-400 hover:text-white'}`}
            >
              Tất cả gợi ý
            </button>
            <button 
              onClick={() => setSelectedFilter('database')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${selectedFilter === 'database' ? 'bg-[#00e5ff] text-black shadow-[0_0_12px_rgba(0,229,255,0.2)]' : 'bg-[#0d1527] border border-gray-800 text-gray-400 hover:text-white'}`}
            >
              Cơ sở dữ liệu
            </button>
            <button 
              onClick={() => setSelectedFilter('security')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${selectedFilter === 'security' ? 'bg-[#00e5ff] text-black shadow-[0_0_12px_rgba(0,229,255,0.2)]' : 'bg-[#0d1527] border border-gray-800 text-gray-400 hover:text-white'}`}
            >
              Bảo mật Auth
            </button>
            <button 
              onClick={() => setSelectedFilter('cloud')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${selectedFilter === 'cloud' ? 'bg-[#00e5ff] text-black shadow-[0_0_12px_rgba(0,229,255,0.2)]' : 'bg-[#0d1527] border border-gray-800 text-gray-400 hover:text-white'}`}
            >
              DevOps & Cloud
            </button>
          </div>

          <div className="text-[11px] text-gray-400 bg-gray-900/40 border border-gray-800 px-3 py-1 rounded-lg">
            🔍 Khám phá <span className="text-[#00e5ff] font-bold">{filteredCourses.length}</span> học liệu được may đo riêng cho bạn
          </div>
        </div>

        {/* Danh sách khóa học dưới dạng Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredCourses.map((course) => (
            <div 
              key={course.id} 
              className="group relative rounded-xl border border-gray-800/60 bg-[#0d1527]/50 p-5 backdrop-blur-sm shadow-md hover:border-[#00e5ff]/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Phần tag đầu của Card */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-extrabold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-md">
                    {course.tag}
                  </span>
                  <div className="flex items-center gap-1 text-[11px] text-gray-400">
                    <Star size={12} className="text-amber-400 fill-amber-400" />
                    <span className="font-bold text-white">{course.rating}</span>
                    <span>({course.reviews})</span>
                  </div>
                </div>

                {/* Tiêu đề & Thông tin cơ bản */}
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-[#070c16] border border-gray-800 flex items-center justify-center text-xl shrink-0 group-hover:scale-105 transition-transform">
                    {course.image}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold leading-snug text-gray-100 group-hover:text-white transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-0.5">{course.provider}</p>
                  </div>
                </div>
              </div>

              {/* Thông tin Meta phía dưới chân Card */}
              <div className="border-t border-gray-900 pt-3 mt-2 flex items-center justify-between text-[11px] text-gray-400">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><BookOpen size={12} className="text-gray-500" /> {course.duration}</span>
                  <span className="flex items-center gap-1"><Award size={12} className="text-gray-500" /> {course.level}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Khu vực điều hướng chân trang (Hành động kế tiếp trong Flow) */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-800/40 pt-4">
          <button 
            onClick={() => navigate('/skill-gap')}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors font-semibold py-2 px-3 border border-gray-800 rounded-lg hover:bg-gray-800/40 w-full sm:w-auto justify-center"
          >
            <ChevronLeft size={14} /> Quay lại Khoảng cách kỹ năng
          </button>
          
          <button 
            onClick={() => navigate('/progress')} 
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-6 py-2.5 bg-gradient-to-r from-[#00e5ff] to-[#7c3aed] text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:opacity-90 transition-all shadow-[0_0_20px_rgba(124,58,237,0.15)] active:scale-[0.98]"
          >
            Theo dõi tiến độ học tập
            <ArrowRight size={14} />
          </button>
        </div>

      </div>
    </div>
  );
}

export default Courses;
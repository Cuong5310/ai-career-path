import { useState, useEffect } from "react";

function Navbar({ onUploadClick, onLoginClick }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`sticky top-0 w-full flex justify-between items-center px-12 transition-all duration-300 z-50 ${
        scrolled
          ? "py-4 bg-[#080c10]/80 backdrop-blur-xl border-b border-white/5 shadow-2xl"
          : "py-6 bg-transparent"
      }`}
    >
      {/* Logo */}
      <div
        className="text-2xl cursor-pointer flex items-center gap-1"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <span className="font-extrabold text-white tracking-tight">Dev</span>
        <span className="font-extrabold text-[#00E5FF] tracking-tight">Path</span>
        <span className="font-medium text-white/70 ml-1">AI</span>
      </div>

      {/* Menu */}
      <div className="hidden md:flex gap-10 text-[14px] items-center font-medium">
        <button
          onClick={() => scrollToSection("how")}
          className="text-[#6b7a95] hover:text-white transition-colors"
        >
          Cách hoạt động
        </button>

        <button
          onClick={() => scrollToSection("roadmaps")}
          className="text-[#6b7a95] hover:text-white transition-colors"
        >
          Lộ trình
        </button>

        <button
          onClick={onUploadClick}
          className="text-[#6b7a95] hover:text-white transition-colors"
        >
          Phân tích CV
        </button>

        {/* Đã sửa nút này thành Đăng nhập và gọi onLoginClick */}
        <button
          onClick={onLoginClick}
          className="bg-[#00E5FF] hover:bg-[#00E5FF]/80 text-[#080c10] px-8 py-3 rounded-[10px] font-bold text-[15px] transition-all transform hover:scale-105 active:scale-95 shadow-[0_8px_20px_rgba(0,207,232,0.2)]"
        >
          Đăng nhập
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
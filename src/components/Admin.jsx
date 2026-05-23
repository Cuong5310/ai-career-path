import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, Users, Activity, Briefcase, HelpCircle, 
  Search, Bell, LogOut, Edit, Trash2, Plus, Filter, 
  CheckCircle, Eye, Lock, Unlock, ArrowUpRight, ArrowDownRight, RefreshCw
} from 'lucide-react';

export default function AdminDashboard() {
  // --- QUẢN LÝ TRẠNG THÁI (STATES) ---
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showNotif, setShowNotif] = useState(false);
  const [hasNotifBadge, setHasNotifBadge] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Tự động đóng popup thông báo khi đổi tab
  useEffect(() => {
    setShowNotif(false);
  }, [activeTab]);

  // Hàm xử lý tiêu đề Topbar tương ứng với tab hiện tại
  const getTopbarTitle = () => {
    switch (activeTab) {
      case 'dashboard': return "Dashboard & Hệ thống";
      case 'users': return "Quản lý tài khoản học viên";
      case 'activity': return "Hoạt động học tập thực tế";
      case 'careers': return "Dữ liệu nghề nghiệp & Core AI";
      case 'quiz': return "Ngân hàng câu hỏi đánh giá";
      default: return "DevPath AI Admin";
    }
  };

  const clearNotifBadge = () => {
    setHasNotifBadge(false);
    alert("Đã đánh dấu đọc toàn bộ thông báo hệ thống!");
  };

  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh', background: '#06090f', color: '#e2e8f0' }}>
      {/* ── CHÈN STYLE CSS GỐC AN TOÀN TRONG REACT ── */}
      <style dangerouslySetInnerHTML={{ __html: `
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        :root {
          --bg: #06090f;
          --surface: #0c1118;
          --surface2: #111820;
          --border: #1a2435;
          --border2: #243044;
          --accent: #00e5ff;
          --accent2: #7c3aed;
          --accent3: #f59e0b;
          --green: #22c55e;
          --red: #ef4444;
          --orange: #f59e0b;
          --text: #e2e8f0;
          --muted: #64748b;
          --muted2: #94a3b8;
          --card: #0e1622;
        }

        body { overflow-x: hidden; font-family: 'DM Sans', sans-serif; }

        /* ── SIDEBAR ── */
        .sidebar {
          width: 240px; flex-shrink: 0; background: var(--surface); border-right: 1px solid var(--border);
          display: flex; flex-direction: column; position: fixed; top: 0; left: 0; bottom: 0; z-index: 100;
        }
        .sb-logo { padding: 22px 20px 16px; border-bottom: 1px solid var(--border); }
        .sb-logo-text { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 18px; letter-spacing: -0.5px; }
        .sb-logo-text span { color: var(--accent); }
        
        .sb-nav { padding: 12px 0; flex: 1; overflow-y: auto; }
        .sb-section { padding: 10px 18px 4px; font-size: 10px; font-weight: 600; letter-spacing: 1.4px; text-transform: uppercase; color: var(--muted); opacity: 0.6; }
        .sb-item { display: flex; align-items: center; gap: 10px; padding: 9px 18px; cursor: pointer; transition: all 0.15s; border-left: 2px solid transparent; font-size: 13px; font-weight: 500; color: var(--muted2); }
        .sb-item:hover { background: rgba(0,229,255,0.04); color: var(--text); }
        .sb-item.active { background: rgba(0,229,255,0.07); border-left-color: var(--accent); color: var(--text); }
        .sb-item.active svg { color: var(--accent); }
        
        .sb-badge { margin-left: auto; background: rgba(239,68,68,0.15); color: var(--red); border-radius: 10px; padding: 1px 7px; font-size: 10px; font-weight: 700; font-family: 'DM Mono', monospace; }
        .sb-badge.green { background: rgba(34,197,94,0.12); color: var(--green); }
        .sb-badge.orange { background: rgba(245,158,11,0.12); color: var(--orange); }

        .sb-footer { padding: 14px 18px; border-top: 1px solid var(--border); display: flex; align-items: center; gap: 10px; }
        .admin-avatar { width: 32px; height: 32px; border-radius: 8px; background: linear-gradient(135deg, var(--accent), var(--accent2)); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #000; }
        .admin-info-name { font-size: 13px; font-weight: 600; }
        .admin-info-role { font-size: 11px; color: var(--muted); }
        .sb-logout { margin-left: auto; background: none; border: none; color: var(--muted); cursor: pointer; padding: 4px; }
        .sb-logout:hover { color: var(--red); }

        /* ── MAIN CONTENT ── */
        .main { margin-left: 240px; flex: 1; display: flex; flex-direction: column; min-height: 100vh; position: relative; }
        .topbar { position: sticky; top: 0; z-index: 50; background: rgba(6,9,15,0.85); backdrop-filter: blur(12px); border-bottom: 1px solid var(--border); padding: 14px 32px; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
        .topbar-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; }
        .topbar-right { display: flex; align-items: center; gap: 14px; position: relative; }
        
        .topbar-search { display: flex; align-items: center; gap: 8px; background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; padding: 7px 14px; font-size: 13px; width: 220px; }
        .topbar-search input { background: none; border: none; outline: none; color: var(--text); font-size: 13px; width: 100%; }

        .notif-container { position: relative; }
        .notif-btn { background: var(--surface2); border: 1px solid var(--border); border-radius: 8px; width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; cursor: pointer; color: var(--muted2); position: relative; }
        .notif-btn:hover { border-color: var(--accent); color: var(--accent); }
        .notif-dot { position: absolute; top: 7px; right: 7px; width: 7px; height: 7px; background: var(--red); border-radius: 50%; border: 1.5px solid var(--bg); }

        .notif-dropdown { position: absolute; top: 46px; right: 0; width: 380px; background: var(--card); border: 1px solid var(--border2); border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.5); display: flex; flex-direction: column; z-index: 200; overflow: hidden; }
        .notif-header { padding: 12px 16px; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
        .notif-header h4 { font-family: 'Syne', sans-serif; font-size: 13px; font-weight: 700; }
        .notif-body { max-height: 360px; overflow-y: auto; padding: 0 16px; }
        .notif-footer { padding: 10px; text-align: center; border-top: 1px solid var(--border); font-size: 11px; color: var(--accent); cursor: pointer; font-weight: 500; }

        .page { padding: 28px 32px 60px; flex: 1; }

        /* STAT CARDS */
        .stat-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 28px; }
        .stat-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 20px; position: relative; overflow: hidden; }
        .stat-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px; }
        .stat-card.cyan::before { background: linear-gradient(90deg, var(--accent), transparent); }
        .stat-card.green::before { background: linear-gradient(90deg, var(--green), transparent); }
        .stat-card.purple::before { background: linear-gradient(90deg, var(--accent2), transparent); }
        .stat-card.orange::before { background: linear-gradient(90deg, var(--orange), transparent); }
        
        .stat-icon { width: 36px; height: 36px; border-radius: 9px; display: flex; align-items: center; justify-content: center; margin-bottom: 14px; font-size: 16px; }
        .stat-icon.cyan { background: rgba(0,229,255,0.1); color: var(--accent); }
        .stat-icon.green { background: rgba(34,197,94,0.1); color: var(--green); }
        .stat-icon.purple { background: rgba(124,58,237,0.1); color: var(--accent2); }
        .stat-icon.orange { background: rgba(245,158,11,0.1); color: var(--orange); }

        .stat-val { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 28px; letter-spacing: -1px; margin-bottom: 4px; line-height: 1; }
        .stat-label { font-size: 12px; color: var(--muted); }
        .stat-delta { display: inline-flex; align-items: center; gap: 3px; font-size: 11px; font-weight: 600; margin-top: 8px; padding: 2px 7px; border-radius: 4px; }
        .stat-delta.up { background: rgba(34,197,94,0.1); color: var(--green); }
        .stat-delta.down { background: rgba(239,68,68,0.1); color: var(--red); }

        .section-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 12px; }
        .section-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; display: flex; align-items: center; gap: 8px; }
        .section-title-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); box-shadow: 0 0 8px rgba(0,229,255,0.6); }

        /* BUTTONS */
        .btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; border: none; font-family: 'DM Sans', sans-serif; transition: all 0.2s; }
        .btn-primary { background: var(--accent); color: #000; box-shadow: 0 0 16px rgba(0,229,255,0.2); }
        .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 0 28px rgba(0,229,255,0.35); }
        .btn-surface { background: var(--surface2); color: var(--muted2); border: 1px solid var(--border); }
        .btn-surface:hover { border-color: var(--border2); color: var(--text); }
        .btn-danger { background: rgba(239,68,68,0.1); color: var(--red); border: 1px solid rgba(239,68,68,0.2); }
        .btn-green { background: rgba(34,197,94,0.1); color: var(--green); border: 1px solid rgba(34,197,94,0.2); }
        .btn-sm { padding: 5px 10px; font-size: 11px; }

        /* TABLES */
        .table-wrap { background: var(--card); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; margin-bottom: 24px; }
        .table-toolbar { padding: 14px 18px; border-bottom: 1px solid var(--border); display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .table-search { display: flex; align-items: center; gap: 7px; background: var(--surface2); border: 1px solid var(--border); border-radius: 7px; padding: 6px 12px; flex: 1; max-width: 280px; }
        .table-search input { background: none; border: none; outline: none; font-size: 12px; color: var(--text); width: 100%; }
        .filter-select { background: var(--surface2); border: 1px solid var(--border); border-radius: 7px; padding: 6px 10px; font-size: 12px; color: var(--muted2); cursor: pointer; outline: none; }
        
        table { width: 100%; border-collapse: collapse; }
        thead tr { border-bottom: 1px solid var(--border); background: rgba(0,0,0,0.15); }
        thead th { padding: 11px 16px; text-align: left; font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.8px; color: var(--muted); }
        tbody tr { border-bottom: 1px solid var(--border); transition: background 0.15s; }
        tbody tr:last-child { border-bottom: none; }
        tbody tr:hover { background: rgba(255,255,255,0.01); }
        td { padding: 12px 16px; font-size: 13px; color: var(--text); }
        .td-mono { font-family: 'DM Mono', monospace; font-size: 12px; }

        .user-cell { display: flex; align-items: center; gap: 10px; }
        .mini-avatar { width: 28px; height: 28px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: #000; }
        .user-name { font-weight: 600; font-size: 13px; }
        .user-email { font-size: 11px; color: var(--muted); }

        .badge { display: inline-flex; align-items: center; gap: 5px; padding: 3px 8px; border-radius: 5px; font-size: 11px; font-weight: 600; }
        .badge-active { background: rgba(34,197,94,0.1); color: var(--green); border: 1px solid rgba(34,197,94,0.2); }
        .badge-locked { background: rgba(239,68,68,0.1); color: var(--red); border: 1px solid rgba(239,68,68,0.2); }
        .badge-pending { background: rgba(245,158,11,0.1); color: var(--orange); border: 1px solid rgba(245,158,11,0.2); }

        .action-group { display: flex; align-items: center; gap: 6px; }
        .action-btn { width: 24px; height: 24px; border-radius: 5px; border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; color: var(--muted2); cursor: pointer; transition: all 0.15s; }
        .action-btn:hover { border-color: var(--border2); color: var(--text); background: var(--surface2); }
        .action-btn.red:hover { color: var(--red); border-color: rgba(239,68,68,0.3); background: rgba(239,68,68,0.05); }

        .table-pagination { padding: 12px 18px; display: flex; align-items: center; justify-content: space-between; font-size: 12px; color: var(--muted); border-top: 1px solid var(--border); }
        .page-btns { display: flex; align-items: center; gap: 4px; }
        .page-btn { padding: 4px 9px; border-radius: 4px; border: 1px solid var(--border); cursor: pointer; font-family: 'DM Mono', monospace; font-size: 11px; }
        .page-btn:hover { border-color: var(--border2); color: var(--text); }
        .page-btn.active { background: var(--accent); color: #000; border-color: var(--accent); font-weight: 700; }

        /* GRID LAYOUTS */
        .grid-2 { display: grid; grid-template-columns: 1.5fr 1fr; gap: 16px; margin-bottom: 24px; }
        .mini-card { background: var(--card); border: 1px solid var(--border); border-radius: 14px; padding: 18px; }
        .mini-card-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 13px; margin-bottom: 14px; color: var(--text); border-bottom: 1px solid var(--border); padding-bottom: 8px; }
        
        .activity-list { display: flex; flex-direction: column; gap: 12px; }
        .activity-item { display: flex; gap: 10px; align-items: flex-start; }
        .act-dot-wrap { width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 11px; }
        .act-dot-wrap.green { background: rgba(34,197,94,0.1); }
        .act-dot-wrap.cyan { background: rgba(0,229,255,0.1); }
        .act-dot-wrap.purple { background: rgba(124,58,237,0.1); }
        .act-text { font-size: 12px; color: var(--muted2); }
        .act-text strong { color: var(--text); }
        .act-time { font-size: 10px; color: var(--muted); margin-top: 2px; font-family: 'DM Mono', monospace; }

        .progress-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
        .progress-label { font-size: 12px; color: var(--muted2); min-width: 110px; }
        .progress-bar-bg { flex: 1; height: 5px; background: var(--border); border-radius: 3px; overflow: hidden; position: relative; }
        .progress-bar-fill { height: 100%; border-radius: 3px; }
        .progress-val { font-size: 11px; font-family: 'DM Mono', monospace; color: var(--muted2); min-width: 32px; text-align: right; }

        .notif-list { display: flex; flex-direction: column; }
        .notif-item { padding: 12px 0; border-bottom: 1px solid var(--border); display: flex; gap: 10px; align-items: flex-start; }
        .notif-item:last-child { border-bottom: none; }
        .notif-text { font-size: 12px; color: var(--muted2); line-height: 1.5; }
        .notif-text strong { color: var(--text); }
        .notif-time { font-size: 10px; color: var(--muted); margin-top: 2px; }
        .notif-unread { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); flex-shrink: 0; margin-top: 5px; }

        @media (max-width: 1200px) { .stat-grid { grid-template-columns: repeat(2, 1fr); } .grid-2 { grid-template-columns: 1fr; } }
      ` }} />

      {/* ─────────────── SIDEBAR NAVIGATION ─────────────── */}
      <aside className="sidebar">
        <div className="sb-logo">
          <div className="sb-logo-text">Dev<span>Path</span> AI</div>
          <div className="sb-logo-badge">🛡️ Admin Core</div>
        </div>

        <nav className="sb-nav">
          <div className="sb-section">Hệ thống tổng quan</div>
          <div className={`sb-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <LayoutDashboard size={16} /> <span>Dashboard chính</span>
          </div>

          <div className="sb-section">Quản trị phân hệ</div>
          <div className={`sb-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
            <Users size={16} /> <span>Tài khoản học viên</span>
            <span className="sb-badge">12.4K</span>
          </div>
          
          <div className={`sb-item ${activeTab === 'activity' ? 'active' : ''}`} onClick={() => setActiveTab('activity')}>
            <Activity size={16} /> <span>Hoạt động thực tế</span>
            <span className="sb-badge green">Live</span>
          </div>

          <div className={`sb-item ${activeTab === 'careers' ? 'active' : ''}`} onClick={() => setActiveTab('careers')}>
            <Briefcase size={16} /> <span>Dữ liệu Core AI</span>
            <span className="sb-badge orange">v2.4</span>
          </div>

          <div className={`sb-item ${activeTab === 'quiz' ? 'active' : ''}`} onClick={() => setActiveTab('quiz')}>
            <HelpCircle size={16} /> <span>Ngân hàng câu hỏi</span>
          </div>
        </nav>

        <div className="sb-footer">
          <div className="admin-avatar">AI</div>
          <div className="admin-info">
            <div className="admin-info-name">Hoàng Minh</div>
            <div className="admin-info-role">Super Administrator</div>
          </div>
          <button className="sb-logout" title="Đăng xuất khỏi hệ thống" onClick={() => alert("Đăng xuất hệ thống!")}>
            <LogOut size={16} />
          </button>
        </div>
      </aside>

      {/* ─────────────── MAIN VIEW CONTAINER ─────────────── */}
      <main className="main">
        {/* TOPBAR */}
        <header className="topbar">
          <div className="topbar-title">{getTopbarTitle()}</div>
          
          <div className="topbar-right">
            <div className="topbar-search">
              <Search size={13} />
              <input 
                type="text" 
                placeholder="Tìm kiếm nhanh..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="notif-container">
              <div className="notif-btn" onClick={() => setShowNotif(!showNotif)}>
                <Bell size={16} />
                {hasNotifBadge && <div className="notif-dot"></div>}
              </div>

              {/* POPUP THÔNG BÁO */}
              {showNotif && (
                <div className="notif-dropdown">
                  <div className="notif-header">
                    <h4>Thông báo hệ thống</h4>
                    <span className="badge badge-locked btn-sm" style={{ cursor: 'pointer' }} onClick={clearNotifBadge}>
                      Đánh dấu đã đọc
                    </span>
                  </div>
                  <div className="notif-body">
                    <div className="notif-list">
                      <div className="notif-item">
                        <div className="notif-unread"></div>
                        <div>
                          <div className="notif-text">Học viên <strong>Lê Văn Đạt</strong> vừa hoàn thành bài Đánh giá Backend với điểm số xuất sắc <strong>95/100</strong>.</div>
                          <div className="notif-time">3 phút trước</div>
                        </div>
                      </div>
                      <div className="notif-item">
                        <div className="notif-unread"></div>
                        <div>
                          <div className="notif-text">Hệ thống Core AI tự động cập nhật sơ đồ cây kỹ năng cho ngành <strong>Data Engineer</strong> thành công.</div>
                          <div className="notif-time">1 giờ trước</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="notif-footer">Xem tất cả thông báo hệ thống</div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* ── TAB 1: DASHBOARD CHÍNH ── */}
        {activeTab === 'dashboard' && (
          <div className="page">
            <div className="stat-grid">
              <div className="stat-card cyan">
                <div className="stat-icon cyan"><Users size={16} /></div>
                <div className="stat-val">12,482</div>
                <div className="stat-label">Tổng Học Viên Đăng Ký</div>
                <div className="stat-delta up"><ArrowUpRight size={10} /> +12.5% tháng này</div>
              </div>

              <div className="stat-card green">
                <div className="stat-icon green"><CheckCircle size={16} /></div>
                <div className="stat-val">3,892</div>
                <div className="stat-label">CV Được Quét Thành Công</div>
                <div className="stat-delta up"><ArrowUpRight size={10} /> +8.2% tuần qua</div>
              </div>

              <div className="stat-card purple">
                <div className="stat-icon purple"><RefreshCw size={16} /></div>
                <div className="stat-val">342 ms</div>
                <div className="stat-label">Latency API Trung Bình</div>
                <div className="stat-delta up" style={{ color: 'var(--green)', background: 'rgba(34,197,94,0.1)' }}>Ổn định</div>
              </div>

              <div className="stat-card orange">
                <div className="stat-icon orange"><Briefcase size={16} /></div>
                <div className="stat-val">84,152</div>
                <div className="stat-label">Tổng Số Token Gọi AI</div>
                <div className="stat-delta down"><ArrowDownRight size={10} /> -4.2% hôm nay</div>
              </div>
            </div>

            <div className="grid-2">
              {/* Thống kê học tập tỷ lệ */}
              <div className="mini-card">
                <div className="mini-card-title">Tỷ lệ phân phối lộ trình học tập</div>
                <div style={{ marginTop: '15px' }}>
                  <div className="progress-row">
                    <span className="progress-label">🌐 Backend Developer</span>
                    <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '42%', background: 'var(--accent)' }}></div></div>
                    <span className="progress-val">42%</span>
                  </div>
                  <div className="progress-row">
                    <span className="progress-label">🎨 Frontend Developer</span>
                    <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '28%', background: 'var(--accent2)' }}></div></div>
                    <span className="progress-val">28%</span>
                  </div>
                  <div className="progress-row">
                    <span className="progress-label">🤖 Data AI/ML</span>
                    <div className="progress-bar-bg"><div className="progress-bar-fill" style={{ width: '15%', background: 'var(--orange)' }}></div></div>
                    <span className="progress-val">15%</span>
                  </div>
                </div>
              </div>

              {/* Lịch sử phiên bản */}
              <div className="mini-card">
                <div className="mini-card-title">Lịch sử phiên bản Core AI</div>
                <div className="activity-list">
                  <div className="activity-item">
                    <div className="act-dot-wrap green">✅</div>
                    <div>
                      <div className="act-text"><strong>v2.4.1</strong> — Tối ưu prompt trích xuất kỹ năng nâng cao.</div>
                      <div className="act-time">Hiện tại · 15/01/2026</div>
                    </div>
                  </div>
                  <div className="activity-item">
                    <div className="act-dot-wrap cyan">📦</div>
                    <div>
                      <div className="act-text"><strong>v2.3.0</strong> — Tích hợp bộ đọc CV đa ngôn ngữ thông minh.</div>
                      <div className="act-time">28/12/2025</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: TÀI KHOẢN HỌC VIÊN ── */}
        {activeTab === 'users' && (
          <div className="page">
            <div className="section-head">
              <div className="section-title"><div className="section-title-dot"></div> Danh sách học viên hệ thống</div>
              <button className="btn btn-primary"><Plus size={14} /> Thêm tài khoản mới</button>
            </div>

            <div className="table-wrap">
              <div className="table-toolbar">
                <div className="table-search">
                  <Search size={12} />
                  <input type="text" placeholder="Tìm kiếm tên, email học viên..." />
                </div>
                <select className="filter-select">
                  <option>Tất cả lộ trình học</option>
                  <option>Backend Node.js</option>
                  <option>Frontend React</option>
                </select>
              </div>

              <table>
                <thead>
                  <tr>
                    <th>Học viên</th>
                    <th>Lộ trình đăng ký</th>
                    <th>Điểm Đánh giá</th>
                    <th>Tiến độ học</th>
                    <th>Ngày tham gia</th>
                    <th>Trạng thái</th>
                    <th>Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="user-cell">
                        <div className="mini-avatar" style={{ background: '#00e5ff' }}>NL</div>
                        <div>
                          <div className="user-name">Nguyễn Đức Long</div>
                          <div className="user-email">longnd@gmail.com</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge" style={{ background: 'rgba(0,229,255,0.08)', color: 'var(--accent)' }}>⚙️ Backend Node.js</span></td>
                    <td className="td-mono"><strong>85</strong>/100</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div className="progress-bar-bg" style={{ width: '70px' }}><div className="progress-bar-fill" style={{ width: '68%', background: 'var(--accent)' }}></div></div>
                        <span className="td-mono">68%</span>
                      </div>
                    </td>
                    <td className="td-mono">2026-02-14</td>
                    <td><span className="badge badge-active">Hoạt động</span></td>
                    <td>
                      <div className="action-group">
                        <div className="action-btn" title="Xem chi tiết"><Eye size={12} /></div>
                        <div className="action-btn" title="Sửa thông tin"><Edit size={12} /></div>
                        <div className="action-btn" style={{ color: 'var(--green)' }} title="Mở khóa tài khoản"><Unlock size={12} /></div>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── TABS KHÁC ĐƯỢC GIỮ PHÒNG HỜ SẴN SÀNG CHO PHÁT TRIỂN ── */}
        {(activeTab === 'activity' || activeTab === 'careers' || activeTab === 'quiz') && (
          <div className="page">
            <div className="mini-card" style={{ padding: '40px', textAlign: 'center' }}>
              <div className="section-title" style={{ justifyContent: 'center', marginBottom: '10px' }}>
                <div className="section-title-dot"></div> Phân hệ {getTopbarTitle()} đang tải dữ liệu...
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '13px' }}>Hệ thống quản trị thời gian thực đã được liên kết thành công với React State.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
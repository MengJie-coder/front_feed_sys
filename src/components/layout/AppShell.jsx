import { NavLink, Outlet } from 'react-router-dom';
import './AppShell.css';

export function AppShell() {
  return (
    <div className="app-shell">
      <header className="top-nav" aria-label="主导航">
        <NavLink to="/" className="brand" aria-label="返回首页">
          <span className="brand-mark">抖</span>
          <span>Feed MVP</span>
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/">首页</NavLink>
          <NavLink to="/profile">个人中心</NavLink>
          <NavLink to="/login">登录</NavLink>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}

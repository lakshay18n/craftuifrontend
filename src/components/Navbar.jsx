const Navbar = ({ theme, setTheme }) => {
  return (
    <>
      <nav className="navbar">
        <div className="navbar-left">
          <span className="logo">Craft</span>
          <span className="logo2">UI</span>
        </div>
      </nav>

      <style>{`
        .navbar {
          position: relative;
          height: 64px;
          width: 100%;
          background: #0b0b10;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 24px;
          border-bottom: 2px solid #242429ff;
        }

        .navbar-left {
          display: flex;
          align-items: center;
        }

        .navbar-left .logo {
          font-size: 42px;
          font-weight: 500;
          color: #ffffffff;
          letter-spacing: 0.5px;
        }

        .navbar-left .logo2 {
          border-radius: 8px;
          background: linear-gradient(135deg, #a855f7, #7c3aed);
          padding: 0 6px;
          margin-left: 6px;
          font-size: 42px;
          font-weight: 500;
          color: #0b0b10;
          letter-spacing: 0.5px;
        }

        /* ---------- Responsive ---------- */
        @media (max-width: 768px) {
          .navbar {
            height: 56px;
            padding: 0 12px;
          }

          .navbar-left .logo,
          .navbar-left .logo2 {
            font-size: 30px;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;

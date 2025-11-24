import React from "react";

function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-black to-neutral-900 text-center py-4 text-slate-400 text-sm">
      © {new Date().getFullYear()} All Rights Reserved. Designed & Developed by <span className="text-white font-semibold">Havaa Tech</span>.
    </footer>
  );
}

export default Footer;

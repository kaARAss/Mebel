import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full mt-20 pt-8 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 w-full grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        <div className="hidden md:flex flex-col justify-center">
          {/* Empty left column for balance */}
        </div>
        
        <div className="flex flex-col justify-center items-center">
          <p className="text-center text-white/60 text-sm cursor-default">
            © {new Date().getFullYear()} Мебель Мир. Все права защищены.
          </p>
        </div>

        <div className="flex flex-col md:flex-row justify-center md:justify-end items-center gap-4 text-sm text-white/60">
          <Link to="/privacy" className="hover:text-white transition-colors cursor-pointer">Политика конфиденциальности</Link>
          <span className="hidden md:block">|</span>
          <Link to="/terms" className="hover:text-white transition-colors cursor-pointer">Пользовательское соглашение</Link>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

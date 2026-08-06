import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Instagram, Phone, Send } from "lucide-react";

const VKIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.0965 7.15182C22.2539 6.62634 22.0965 6.22384 21.3093 6.22384H18.8475C18.1912 6.22384 17.8761 6.57143 17.7186 6.96541C17.7186 6.96541 16.4583 10.0402 14.6729 12.0371C14.0953 12.6148 13.8327 12.7987 13.5176 12.7987C13.3601 12.7987 13.0975 12.6148 13.0975 12.0371V7.15182C13.0975 6.49544 12.9137 6.22384 12.3886 6.22384H8.44185C8.04787 6.22384 7.81156 6.51268 7.81156 6.78854C7.81156 7.37893 8.68114 7.51088 8.81242 9.20465V12.8906C8.81242 13.7176 8.66531 13.8647 8.35025 13.8647C7.51004 13.8647 5.46747 10.7766 4.25965 7.1912C4.02047 6.49544 3.78423 6.22384 3.12785 6.22384H0.666014C0.167232 6.22384 0.0625 6.45607 0.0625 6.70275C0.0625 7.13591 0.613867 9.27624 3.4496 13.2541C5.33996 15.9723 7.23018 17.4735 8.96328 17.4735C10.0134 17.4735 10.276 17.2372 10.276 16.6073V14.6293C10.276 13.8941 10.4312 13.747 10.9563 13.747C11.3503 13.747 12.033 13.9439 13.6366 15.4851C15.4746 17.3232 15.7725 17.4735 16.4289 17.4735H18.8907C19.3895 17.4735 19.6521 17.2238 19.5085 16.7381C19.3364 16.2524 18.7303 15.5041 17.969 14.646C17.5488 14.1472 16.9187 13.609 16.7087 13.3202C16.42 12.9526 16.4988 12.7951 16.7087 12.4538C16.7087 12.4538 19.8248 8.0446 22.0965 7.15182Z"/>
  </svg>
);

const NavBar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner relative">
        <div className="flex-1">
          <Link to="/" className="logo font-serif text-2xl font-bold tracking-wider">
            Мебель Мир
          </Link>
        </div>

        <nav className="desktop hidden md:block absolute left-1/2 -translate-x-1/2">
          <ul className="flex items-center gap-6">
            <li className="group">
              <Link to="/catalog">
                <span>Каталог</span>
                <span className="underline" />
              </Link>
            </li>
            <li className="group">
              <Link to="/contacts">
                <span>Контакты</span>
                <span className="underline" />
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex flex-1 justify-end items-center gap-6 lg:gap-8">
          <div className="flex items-center gap-4 lg:gap-6 hidden md:flex">
            <a href="#" className="hover:text-amber-500 transition-colors" title="ВКонтакте">
              <VKIcon />
            </a>
            <a href="#" className="hover:text-amber-500 transition-colors" title="Telegram">
              <Send size={22} />
            </a>
            <a href="#" className="hover:text-amber-500 transition-colors" title="Instagram">
              <Instagram size={22} />
            </a>
            <a href="tel:+70000000000" className="hover:text-amber-500 transition-colors" title="Телефон">
              <Phone size={22} />
            </a>
          </div>

          <Link to="/contacts" className="contact-btn group hidden md:block">
            <div className="inner">
              <span>Оставить заявку</span>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default NavBar;

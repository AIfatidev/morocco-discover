import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { LANGUAGES } from '../i18n';
import logo from '../assets/discover-morocco-logo.svg';
import AuthModal from './AuthModal';
import { Icon } from './Icon';
import styles from './Navbar.module.css';

export default function Navbar({
  onHome,
  onNearby,
  onSectionSelect,
  language,
  onLanguageChange,
  theme,
  onThemeToggle,
  labels,
  activeSection,
}) {
  const { user, logout } = useAuth();
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const currentLang = LANGUAGES.find(l => l.code === language) || LANGUAGES[0];
  const closeMobileMenu = () => setIsMobileMenuOpen(false);
  const handleMenuAction = (action) => {
    action();
    closeMobileMenu();
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.brand}>
          <img className={styles.logo} src={logo} alt="Discover Morocco" />
        </div>

        <div
          className={`${styles.mobileMenuWrap} ${isMobileMenuOpen ? styles.mobileMenuOpen : ''}`}
          onMouseEnter={() => setIsMobileMenuOpen(true)}
          onMouseLeave={closeMobileMenu}
        >
          <button
            className={styles.mobileMenuButton}
            type="button"
            aria-label="Menu"
            aria-expanded={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen(open => !open)}
          >
            <span />
            <span />
            <span />
          </button>

          <div className={styles.menu}>
            <button className={`${styles.menuItem} ${activeSection === 'discover' ? styles.activeMenuItem : ''}`} type="button" onClick={() => handleMenuAction(onHome)}>
              <Icon name="home" className={styles.menuIcon} />
              {labels.home}
            </button>
            <button className={`${styles.menuItem} ${activeSection === 'comments' ? styles.activeMenuItem : ''}`} type="button" onClick={() => handleMenuAction(() => onSectionSelect('comments'))}>
              <Icon name="message" className={styles.menuIcon} />
              {labels.comments}
            </button>
            <button className={`${styles.menuItem} ${activeSection === 'contact' ? styles.activeMenuItem : ''}`} type="button" onClick={() => handleMenuAction(() => onSectionSelect('contact'))}>
              <Icon name="message" className={styles.menuIcon} />
              {labels.contact}
            </button>
            <button className={`${styles.menuItem} ${activeSection === 'localisation' ? styles.activeMenuItem : ''}`} type="button" onClick={() => handleMenuAction(onNearby)}>
              <Icon name="pin" className={styles.menuIcon} />
              {labels.location}
            </button>
            <button className={`${styles.menuItem} ${activeSection === 'profile' ? styles.activeMenuItem : ''}`} type="button" onClick={() => handleMenuAction(() => onSectionSelect('profile'))}>
              <Icon name="user" className={styles.menuIcon} />
              {labels.profile}
            </button>
          </div>
        </div>

        <div className={styles.auth}>
          {user ? (
            <>
              <span className={styles.welcome}>{labels.hi}, {user.username}</span>
              <button className="btn-ghost" type="button" onClick={logout}>{labels.logout}</button>
            </>
          ) : (
            <button className="btn-primary" type="button" onClick={() => { setAuthMode('register'); setShowAuth(true); }}>
              {labels.signUp}
            </button>
          )}

          <div className={styles.rightControls}>
            <div className={styles.langDropdownWrap}>
              <button className={styles.langTrigger} type="button" aria-label={labels.language}>
                <Icon name="globe" className={styles.controlIcon} />
                <span>{currentLang.label}</span>
                <span className={styles.langChevron}>v</span>
              </button>
              <div className={styles.langDropdown}>
                <div className={styles.langDropdownInner}>
                  {LANGUAGES.map(item => (
                    <button
                      key={item.code}
                      type="button"
                      className={`${styles.langOption} ${language === item.code ? styles.activeLang : ''}`}
                      onMouseDown={(e) => { e.preventDefault(); onLanguageChange(item.code); }}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              className={styles.themeButton}
              type="button"
              onClick={onThemeToggle}
              title={theme === 'dark' ? labels.lightMode : labels.darkMode}
            >
              <Icon name={theme === 'dark' ? 'sun' : 'moon'} className={styles.controlIcon} />
            </button>
          </div>
        </div>
      </nav>

      {showAuth && (
        <AuthModal
          mode={authMode}
          onClose={() => setShowAuth(false)}
          language={language}
        />
      )}
    </>
  );
}

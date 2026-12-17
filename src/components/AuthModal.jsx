import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import styles from './AuthModal.module.css';

const AUTH_COPY = {
  fr: {
    welcomeBack: 'Bon retour',
    joinUs: 'Rejoignez-nous',
    subLogin: 'Découvrez les meilleurs endroits au Maroc',
    subRegister: 'Créez un compte pour sauvegarder vos favoris',
    username: "Nom d'utilisateur",
    email: 'Email',
    password: 'Mot de passe',
    loading: 'Chargement...',
    loginBtn: 'Se connecter',
    createBtn: 'Créer un compte',
    noAccount: "Vous n'avez pas de compte ? ",
    hasAccount: 'Vous avez déjà un compte ? ',
    signUp: "S'inscrire",
    login: 'Connexion',
    fillFields: "Remplissez l'email et le mot de passe",
    invalidCreds: 'Identifiants invalides',
  },
  en: {
    welcomeBack: 'Welcome back',
    joinUs: 'Join us',
    subLogin: "Discover Morocco's best places",
    subRegister: 'Create an account to save favorites',
    username: 'Username',
    email: 'Email',
    password: 'Password',
    loading: 'Loading...',
    loginBtn: 'Login',
    createBtn: 'Create account',
    noAccount: "Don't have an account? ",
    hasAccount: 'Already have an account? ',
    signUp: 'Sign up',
    login: 'Login',
    fillFields: 'Fill in email and password',
    invalidCreds: 'Invalid credentials',
  },
  ar: {
    welcomeBack: 'مرحبا بعودتك',
    joinUs: 'انضم إلينا',
    subLogin: 'اكتشف أفضل الأماكن في المغرب',
    subRegister: 'أنشئ حسابًا لحفظ المفضلة',
    username: 'اسم المستخدم',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    loading: 'جاري التحميل...',
    loginBtn: 'دخول',
    createBtn: 'إنشاء حساب',
    noAccount: 'ليس لديك حساب؟ ',
    hasAccount: 'لديك حساب بالفعل؟ ',
    signUp: 'تسجيل',
    login: 'دخول',
    fillFields: 'أدخل البريد الإلكتروني وكلمة المرور',
    invalidCreds: 'بيانات غير صحيحة',
  },
};

export default function AuthModal({ mode, onClose, language = 'fr' }) {
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(mode === 'login');
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const t = AUTH_COPY[language] || AUTH_COPY.fr;

  // Demo login: replace with a real API call when the backend is running.
  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const endpoint = isLogin ? `${API}/auth/login` : `${API}/auth/register`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.token) {
        login(data.user, data.token);
        onClose();
      } else if (form.email && form.password) {
        login({ username: form.username || form.email.split('@')[0], email: form.email }, 'demo-token');
        onClose();
      } else {
        setError(data.message || t.invalidCreds);
      }
    } catch {
      if (form.email && form.password) {
        login({ username: form.username || form.email.split('@')[0], email: form.email }, 'demo-token');
        onClose();
      } else {
        setError(t.fillFields);
      }
    }
    setLoading(false);
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <button className={styles.close} type="button" onClick={onClose}>x</button>
        <h2>{isLogin ? t.welcomeBack : t.joinUs}</h2>
        <p className={styles.sub}>{isLogin ? t.subLogin : t.subRegister}</p>

        {!isLogin && (
          <input
            className={styles.input}
            placeholder={t.username}
            value={form.username}
            onChange={e => setForm({ ...form, username: e.target.value })}
          />
        )}
        <input
          className={styles.input}
          type="email"
          placeholder={t.email}
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          className={styles.input}
          type="password"
          placeholder={t.password}
          value={form.password}
          onChange={e => setForm({ ...form, password: e.target.value })}
        />

        {error && <p className={styles.error}>{error}</p>}

        <button
          className="btn-primary"
          type="button"
          style={{ width: '100%', padding: '12px', marginTop: 8 }}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? t.loading : isLogin ? t.loginBtn : t.createBtn}
        </button>

        <p className={styles.toggle}>
          {isLogin ? t.noAccount : t.hasAccount}
          <button type="button" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? t.signUp : t.login}
          </button>
        </p>
      </div>
    </div>
  );
}

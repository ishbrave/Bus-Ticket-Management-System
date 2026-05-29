import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useUI } from '../hooks/useUI';
import { authAPI } from '../api/endpoints';
import {
  BusFront, User, Lock, Eye, EyeOff, ArrowLeft,
  Shield, Clock, Ticket
} from 'lucide-react';
import { validateLogin } from '../utils/validations';

export default function Login() {
  const { login } = useAuth();
  const { showToast } = useUI();
  const navigate = useNavigate();

  const [step, setStep] = useState('login');
  const [form, setForm] = useState({ username: '', password: '' });
  const [forgotForm, setForgotForm] = useState({ username: '' });
  const [resetForm, setResetForm] = useState({ securityAnswer: '', newPassword: '' });
  const [securityQuestion, setSecurityQuestion] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleLogin = async (e) => {
    e.preventDefault();
    const validationErrors = validateLogin(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setLoading(true);
    try {
      const res = await login(form);
      if (res.success) {
        showToast('Login successful!');
        navigate('/dashboard');
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleFindQuestion = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.forgotPassword({ username: forgotForm.username });
      if (res.data.success) {
        setSecurityQuestion(res.data.data.securityQuestion);
        setStep('reset');
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'User not found', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.resetPassword({
        username: forgotForm.username,
        ...resetForm,
      });
      if (res.data.success) {
        showToast('Password reset successful! Please login.');
        setStep('login');
        setForgotForm({ username: '' });
        setResetForm({ securityAnswer: '', newPassword: '' });
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Reset failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex">
      {/* Left - Decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute w-64 h-64 bg-white/20 rounded-full blur-3xl -top-20 -left-20" />
        <div className="absolute w-64 h-64 bg-white/20 rounded-full blur-3xl -bottom-20 -right-20" />
        <div className="relative grid grid-cols-1 gap-4 max-w-sm">
          {[
            { icon: Shield, label: 'Secure', sub: 'Your data is protected' },
            { icon: Clock, label: 'Real-time', sub: 'Live seat tracking' },
            { icon: Ticket, label: 'Easy Booking', sub: 'One-click ticket issue' },
          ].map((item, i) => (
            <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex items-center gap-3">
              <item.icon className="w-6 h-6 text-white" />
              <div>
                <p className="text-white font-semibold text-sm">{item.label}</p>
                <p className="text-white/60 text-xs">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full animate-fade-in">
          <div className="text-center mb-8">
            <div className="bg-blue-600 rounded-lg p-2 w-fit mx-auto mb-4">
              <BusFront className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Welcome back</h1>
            <p className="text-gray-400 text-sm">Sign in to your TransitPro account</p>
          </div>

          {step === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Username"
                  value={form.username}
                  onChange={(e) => { setForm({ ...form, username: e.target.value }); setErrors({ ...errors, username: null }); }}
                  className={`w-full border rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.username ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`}
                />
                {errors.username && <p className="text-red-500 text-xs mt-1 ml-1">{errors.username}</p>}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Password"
                  value={form.password}
                  onChange={(e) => { setForm({ ...form, password: e.target.value }); setErrors({ ...errors, password: null }); }}
                  className={`w-full border rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.password ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                {errors.password && <p className="text-red-500 text-xs mt-1 ml-1">{errors.password}</p>}
              </div>
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setStep('forgot')}
                  className="text-blue-600 text-sm hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors disabled:opacity-60"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
              <p className="text-center text-sm text-gray-500">
                Don't have an account?{' '}
                <Link to="/auth/register" className="text-blue-600 hover:underline font-medium">
                  Create account
                </Link>
              </p>
            </form>
          )}

          {step === 'forgot' && (
            <form onSubmit={handleFindQuestion} className="space-y-4">
              <button type="button" onClick={() => setStep('login')} className="flex items-center gap-1 text-blue-600 text-sm hover:underline">
                <ArrowLeft className="w-4 h-4" /> Back to login
              </button>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={forgotForm.username}
                  onChange={(e) => setForgotForm({ username: e.target.value })}
                  className="w-full border border-blue-100 rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors disabled:opacity-60"
              >
                {loading ? 'Finding...' : 'Find Security Question'}
              </button>
            </form>
          )}

          {step === 'reset' && (
            <form onSubmit={handleReset} className="space-y-4">
              <button type="button" onClick={() => setStep('forgot')} className="flex items-center gap-1 text-blue-600 text-sm hover:underline">
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700">
                {securityQuestion}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Your security answer"
                  value={resetForm.securityAnswer}
                  onChange={(e) => setResetForm({ ...resetForm, securityAnswer: e.target.value })}
                  className="w-full border border-blue-100 rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800"
                  required
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type={showNewPassword ? 'text' : 'password'}
                  placeholder="New password"
                  value={resetForm.newPassword}
                  onChange={(e) => setResetForm({ ...resetForm, newPassword: e.target.value })}
                  className="w-full border border-blue-100 rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 focus:ring-blue-300 text-gray-800"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors disabled:opacity-60"
              >
                {loading ? 'Resetting...' : 'Reset Password'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useUI } from '../hooks/useUI';
import {
  BusFront, User, Lock, Eye, EyeOff, Phone, HelpCircle,
  Shield, Clock, Ticket
} from 'lucide-react';
import { validateRegister } from '../utils/validations';

const securityQuestions = [
  "What is your mother's maiden name?",
  'What was the name of your first pet?',
  'What city were you born in?',
  'What is your favorite book?',
  'What is the name of your elementary school?',
  'What is your favorite movie?',
  'What was the model of your first car?',
  'What is your favorite food?',
];

export default function Register() {
  const { register } = useAuth();
  const { showToast } = useUI();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: '',
    fullName: '',
    phone: '',
    password: '',
    securityQuestion: securityQuestions[0],
    securityAnswer: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateRegister(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setLoading(true);
    try {
      const res = await register(form);
      if (res.success) {
        showToast('Registration successful!');
        navigate('/dashboard');
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Registration failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex">
      {/* Left - Form */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-md w-full animate-fade-in">
          <div className="text-center mb-8">
            <div className="bg-blue-600 rounded-lg p-2 w-fit mx-auto mb-4">
              <BusFront className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Create Account</h1>
            <p className="text-gray-400 text-sm">Join TransitPro Rwanda Ltd</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={form.username}
                    onChange={handleChange}
                    className={`w-full border rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.username ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`}
                  />
                </div>
                {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username}</p>}
              </div>
              <div>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={form.fullName}
                    onChange={handleChange}
                    className={`w-full border rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.fullName ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`}
                  />
                </div>
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>
            </div>

            <div>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  name="phone"
                  placeholder="Phone (e.g., 078XXXXXXX)"
                  value={form.phone}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.phone ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`}
                />
              </div>
              {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
            </div>

            <div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password (min 6 characters)"
                  value={form.password}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.password ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
            </div>

            <hr className="border-blue-100" />

            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-semibold text-gray-700">Password Recovery Setup</span>
            </div>

            <div>
              <select
                name="securityQuestion"
                value={form.securityQuestion}
                onChange={handleChange}
                className={`w-full border rounded-xl px-4 py-2.5 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.securityQuestion ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`}
              >
                {securityQuestions.map((q, i) => (
                  <option key={i} value={q}>{q}</option>
                ))}
              </select>
              {errors.securityQuestion && <p className="text-red-500 text-xs mt-1">{errors.securityQuestion}</p>}
            </div>

            <div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  name="securityAnswer"
                  placeholder="Your answer"
                  value={form.securityAnswer}
                  onChange={handleChange}
                  className={`w-full border rounded-xl px-4 py-2.5 pl-11 bg-white/80 focus:outline-none focus:ring-2 text-gray-800 ${errors.securityAnswer ? 'border-red-300 focus:ring-red-300' : 'border-blue-100 focus:ring-blue-300'}`}
                />
              </div>
              {errors.securityAnswer && <p className="text-red-500 text-xs mt-1">{errors.securityAnswer}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl shadow-lg shadow-blue-200 font-semibold transition-colors disabled:opacity-60"
            >
              {loading ? 'Creating account...' : 'Create Account'}
            </button>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/auth/login" className="text-blue-600 hover:underline font-medium">
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>

      {/* Right - Decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute w-64 h-64 bg-white/20 rounded-full blur-3xl -top-20 -right-20" />
        <div className="absolute w-64 h-64 bg-white/20 rounded-full blur-3xl -bottom-20 -left-20" />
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
    </div>
  );
}

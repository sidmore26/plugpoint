import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Zap, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1 }
};

const SignupScreen = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [shake, setShake] = useState(false);
  
  const navigate = useNavigate();
  const { signup } = useAuth();

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 820);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email format is invalid';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = async () => {
    if (!validateForm()) {
      triggerShake();
      return;
    }
    
    setIsLoading(true);
    try {
      const success = await signup(formData.name, formData.email, formData.password);
      if (success) {
        navigate('/home', { replace: true });
      } else {
        setErrors({ form: 'Signup failed. This email might already be in use.' });
        triggerShake();
      }
    } catch (error) {
      setErrors({ form: 'Signup failed. Please check your connection.' });
      triggerShake();
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field] || errors.form) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        delete newErrors.form;
        return newErrors;
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-blue-700 flex items-center justify-center p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className={`w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 ${shake ? 'animate-shake' : ''}`}
      >
        <motion.div variants={itemVariants} className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-4 shadow-lg shadow-green-500/50">
            <Zap className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">PlugPoint</h1>
          <p className="text-gray-600 mt-2">Create your account to get started.</p>
        </motion.div>

        <motion.div variants={itemVariants} className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
          <input type="text" value={formData.name} onChange={(e) => handleInputChange('name', e.target.value)} className={`w-full px-4 py-3 rounded-xl border-2 transition-colors ${errors.name ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-green-500'} focus:outline-none focus:ring-2 focus:ring-green-200`} placeholder="Enter your full name" />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </motion.div>

        <motion.div variants={itemVariants} className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
          <input type="email" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} className={`w-full px-4 py-3 rounded-xl border-2 transition-colors ${errors.email ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-green-500'} focus:outline-none focus:ring-2 focus:ring-green-200`} placeholder="Enter your email" />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </motion.div>

        <motion.div variants={itemVariants} className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
          <div className="relative">
            <input type={showPassword ? 'text' : 'password'} value={formData.password} onChange={(e) => handleInputChange('password', e.target.value)} className={`w-full px-4 py-3 pr-12 rounded-xl border-2 transition-colors ${errors.password ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-green-500'} focus:outline-none focus:ring-2 focus:ring-green-200`} placeholder="Create a password" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
          </div>
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </motion.div>

        <motion.div variants={itemVariants} className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
          <div className="relative">
            <input type={showConfirmPassword ? 'text' : 'password'} value={formData.confirmPassword} onChange={(e) => handleInputChange('confirmPassword', e.target.value)} className={`w-full px-4 py-3 pr-12 rounded-xl border-2 transition-colors ${errors.confirmPassword ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-green-500'} focus:outline-none focus:ring-2 focus:ring-green-200`} placeholder="Confirm your password" />
            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">{showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
          </div>
          {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>}
        </motion.div>

        <AnimatePresence>
          {errors.form && (
            <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="text-red-500 text-sm text-center mb-4">{errors.form}</motion.p>
          )}
        </AnimatePresence>

        <motion.div variants={itemVariants}>
          <motion.button onClick={handleSignup} disabled={isLoading} whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full bg-gradient-to-r from-green-600 to-green-500 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg hover:shadow-green-500/40 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center">
            {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Create Account'}
          </motion.button>
        </motion.div>

        <motion.div variants={itemVariants} className="text-center mt-6">
          <span className="text-gray-600">Already have an account? </span>
          <button onClick={() => navigate('/login')} className="text-green-600 font-semibold hover:underline">Sign In</button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SignupScreen;

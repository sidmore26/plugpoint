import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, CreditCard, Smartphone, CheckCircle, Clock, Zap, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PaymentScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { station, slot, sessionData } = location.state || {};
  
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'digital' | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const totalCost = sessionData ? (sessionData.totalCost + 0.50 + sessionData.totalCost * 0.08).toFixed(2) : '0.00';

  const handlePayment = async () => {
    if (!paymentMethod) return;
    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setPaymentComplete(true);
    setTimeout(() => navigate('/home', { replace: true }), 3000);
  };

  if (!sessionData) {
    return (
      <div className="flex-1 bg-gray-50 flex items-center justify-center text-center p-4">
        <div>
          <h2 className="text-xl font-bold mb-2">Oops!</h2>
          <p className="text-gray-600 mb-4">No session data found. Please start a charging session first.</p>
          <button onClick={() => navigate('/map')} className="bg-blue-600 text-white px-4 py-2 rounded-lg">Find a Station</button>
        </div>
      </div>
    );
  }

  if (paymentComplete) {
    return (
      <div className="flex-1 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center px-6 text-white">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 20 }}>
            <CheckCircle size={80} className="mx-auto mb-4" />
          </motion.div>
          <h2 className="text-3xl font-bold mb-2">Payment Successful!</h2>
          <p className="text-green-100 mb-6">Thank you for using PlugPoint</p>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
            <p className="text-4xl font-bold mb-2">${totalCost}</p>
            <p className="text-green-100">A receipt has been sent to your email.</p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50 pb-24">
      {/* Header */}
      <div className="bg-white px-6 pt-12 pb-6 shadow-sm">
        <div className="flex items-center mb-4">
          <button onClick={() => navigate(-1)} className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors"><ArrowLeft size={24} className="text-gray-700" /></button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Payment</h1>
            <p className="text-gray-600 text-sm">Complete your charging session</p>
          </div>
        </div>
      </div>

      {/* Session Summary */}
      <div className="px-6 py-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Session Summary</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center"><div className="bg-blue-100 p-2 rounded-lg mr-3"><Zap className="w-5 h-5 text-blue-600" /></div><div><p className="font-medium text-gray-900">{station?.name}</p><p className="text-gray-600 text-sm">Slot #{slot?.number}</p></div></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-gray-50 rounded-xl"><Clock className="w-6 h-6 text-gray-600 mx-auto mb-1" /><p className="text-sm text-gray-600">Duration</p><p className="font-bold text-gray-900">{Math.floor(sessionData.timeElapsed / 60)}:{(sessionData.timeElapsed % 60).toString().padStart(2, '0')}</p></div>
              <div className="text-center p-3 bg-gray-50 rounded-xl"><Zap className="w-6 h-6 text-gray-600 mx-auto mb-1" /><p className="text-sm text-gray-600">Energy</p><p className="font-bold text-gray-900">{sessionData.energyDelivered.toFixed(1)} kWh</p></div>
            </div>
            <div className="border-t pt-4"><div className="flex justify-between mb-2"><span className="text-gray-600">Charging Cost:</span><span className="font-medium">${sessionData.totalCost.toFixed(2)}</span></div><div className="flex justify-between mb-2"><span className="text-gray-600">Service Fee:</span><span className="font-medium">$0.50</span></div><div className="flex justify-between mb-2"><span className="text-gray-600">Tax (8%):</span><span className="font-medium">${(sessionData.totalCost * 0.08).toFixed(2)}</span></div><hr className="my-2" /><div className="flex justify-between text-lg font-bold"><span className="gradient-text">Total:</span><span className="gradient-text">${totalCost}</span></div></div>
          </div>
        </motion.div>

        {/* Payment Methods */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Select Payment Method</h3>
          <div className="space-y-3">
            <motion.button onClick={() => setPaymentMethod('card')} whileTap={{ scale: 0.98 }} className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
              <div className="bg-blue-100 p-3 rounded-xl mr-4"><CreditCard className="w-6 h-6 text-blue-600" /></div>
              <div className="flex-1 text-left"><p className="font-medium text-gray-900">Credit / Debit Card</p><p className="text-gray-600 text-sm">Visa, MasterCard, AmEx</p></div>
              <motion.div layout className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}>{paymentMethod === 'card' && <motion.div layoutId="checkmark" className="w-3 h-3 bg-white rounded-full" />}</motion.div>
            </motion.button>
            <motion.button onClick={() => setPaymentMethod('digital')} whileTap={{ scale: 0.98 }} className={`w-full p-4 rounded-2xl border-2 transition-all flex items-center ${paymentMethod === 'digital' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
              <div className="bg-green-100 p-3 rounded-xl mr-4"><Smartphone className="w-6 h-6 text-green-600" /></div>
              <div className="flex-1 text-left"><p className="font-medium text-gray-900">Digital Wallet</p><p className="text-gray-600 text-sm">Apple Pay, Google Pay</p></div>
              <motion.div layout className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'digital' ? 'border-blue-600 bg-blue-600' : 'border-gray-300'}`}>{paymentMethod === 'digital' && <motion.div layoutId="checkmark" className="w-3 h-3 bg-white rounded-full" />}</motion.div>
            </motion.button>
          </div>
        </motion.div>

        {/* Pay Button */}
        <motion.button onClick={handlePayment} disabled={!paymentMethod || isProcessing} whileHover={{ scale: paymentMethod && !isProcessing ? 1.02 : 1, y: paymentMethod && !isProcessing ? -2 : 0 }} whileTap={{ scale: paymentMethod && !isProcessing ? 0.98 : 1 }} className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center ${paymentMethod && !isProcessing ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white hover:shadow-lg hover:shadow-blue-500/40' : 'bg-gray-200 text-gray-500 cursor-not-allowed'}`}>
          {isProcessing ? <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white" /> : <><DollarSign size={24} className="mr-2" />Pay ${totalCost}</>}
        </motion.button>
        <p className="text-center text-gray-600 text-sm mt-4">Your payment is secure and encrypted.</p>
      </div>
    </div>
  );
};

export default PaymentScreen;

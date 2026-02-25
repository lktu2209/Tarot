import React from 'react';
import { X, Heart, Copy } from 'lucide-react';
import { DONATION_QR_URL } from '../constants';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Đã sao chép số tài khoản!");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm transition-opacity duration-300">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all scale-100">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-mystic-700 to-mystic-900 p-4 flex justify-between items-center">
          <h3 className="text-xl font-serif font-bold text-mystic-gold flex items-center gap-2">
            <Heart className="w-5 h-5 fill-current text-pink-500" />
            Gieo Duyên Lành
          </h3>
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col items-center text-center">
          <p className="text-gray-600 mb-4 font-sans leading-relaxed">
            Nếu trải bài này mang lại giá trị cho bạn, hãy cân nhắc <strong>donate tùy tâm</strong> để ủng hộ duy trì server và phát triển thêm các tính năng mới.
          </p>
          
          <div className="relative group mb-6 w-full max-w-[280px] aspect-square bg-gray-100 rounded-xl overflow-hidden border-2 border-mystic-gold/30">
             <img 
               src={DONATION_QR_URL} 
               alt="VietQR Donate" 
               className="w-full h-full object-contain p-2"
             />
          </div>

          <div className="w-full bg-gray-50 p-4 rounded-lg border border-gray-200">
            <div className="flex justify-between items-center mb-2">
               <span className="text-sm text-gray-500">Ngân hàng:</span>
               <span className="font-bold text-gray-800">BIDV</span>
            </div>
            <div className="flex justify-between items-center mb-2">
               <span className="text-sm text-gray-500">Chủ tài khoản:</span>
               <span className="font-bold text-gray-800">LE KHAC TU</span>
            </div>
            <div className="flex justify-between items-center bg-white p-2 rounded border border-gray-100 cursor-pointer hover:border-blue-300 transition-colors" onClick={() => copyToClipboard('2610112271')}>
               <span className="text-sm text-gray-500">STK:</span>
               <span className="font-bold text-blue-600 font-mono text-lg">2610112271</span>
               <Copy className="w-4 h-4 text-gray-400 ml-2" />
            </div>
          </div>
          
          <p className="mt-4 text-xs text-gray-400 italic">
            "Cho đi là còn mãi. Cảm ơn tấm lòng vàng của bạn!"
          </p>
        </div>
      </div>
    </div>
  );
};

export default DonationModal;

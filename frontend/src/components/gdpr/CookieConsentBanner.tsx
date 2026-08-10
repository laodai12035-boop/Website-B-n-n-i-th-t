import React, { useEffect, useState } from 'react';
import { Button } from '../ui/Button';
import { ShieldCheck, Cookie } from 'lucide-react';

export const CookieConsentBanner: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('gdpr_cookie_consent');
    if (!consent) {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('gdpr_cookie_consent', 'accepted');
    setShow(false);
  };

  const handleReject = () => {
    localStorage.setItem('gdpr_cookie_consent', 'rejected');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent banner"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50 bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-color)] p-4 rounded-xl shadow-[var(--shadow-lg)] flex flex-col gap-3 animate-fadeIn"
    >
      <div className="flex items-start gap-3">
        <Cookie className="w-5 h-5 text-[var(--accent-primary)] shrink-0 mt-0.5" />
        <div className="flex flex-col gap-1 text-xs">
          <span className="font-bold flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--status-success)]" /> Tuân Thủ Quy Định GDPR & Bảo Mật Cookie
          </span>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            Chúng tôi sử dụng Cookie và công nghệ phân tích nhằm nâng cao trải nghiệm mua sắm đồ nội thất của bạn.
            Chúng tôi không chia sẻ PII với bên thứ ba.
          </p>
        </div>
      </div>

      <div className="flex gap-2 justify-end pt-1">
        <Button variant="outline" size="sm" onClick={handleReject}>
          Từ chối
        </Button>
        <Button variant="primary" size="sm" onClick={handleAccept}>
          Chấp Nhận Tất Cả
        </Button>
      </div>
    </div>
  );
};

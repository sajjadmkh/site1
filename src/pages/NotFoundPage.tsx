import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('صفحه یافت نشد | سنگبری فروردین');

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-bone px-5 pb-20 pt-32">
      <div className="max-w-md text-center">
        <p className="text-[0.68rem] font-semibold tracking-[0.35em] text-gold">۴۰۴</p>
        <h1 className="mt-5 text-3xl font-black text-brown">صفحه موردنظر یافت نشد</h1>
        <p className="mt-4 text-sm leading-relaxed text-brown/60">
          ممکن است نشانی را نادرست وارد کرده باشید یا این صفحه جابه‌جا شده باشد.
        </p>
        <Link to="/" className="btn btn-gold mt-8">
          بازگشت به صفحه اصلی
          <ArrowLeft className="size-4" strokeWidth={2} />
        </Link>
      </div>
    </div>
  );
}

import { Letter } from '@/components/letter';
import { AdminDashboard } from '@/components/admin-dashboard';

export const metadata = {
  title: 'For Madelyn - October 13',
  description: 'A yearly letter of love sent every October 13.',
};

export default function Page() {
  return (
    <main className="w-full">
      <Letter enableMusic={true} autoPlay={false} />
      <AdminDashboard />
    </main>
  );
}

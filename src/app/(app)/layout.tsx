import BottomNav from '@/components/BottomNav';
import VoiceQuery from '@/components/VoiceQuery';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-svh flex-col">
      <main className="flex-1 overflow-y-auto pb-24">{children}</main>
      <VoiceQuery />
      <BottomNav />
    </div>
  );
}

import { AlertsList } from '@/components/alerts/AlertsList';

export default function AlertsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold text-white">Price Alerts</h1>
      <AlertsList />
    </div>
  );
}

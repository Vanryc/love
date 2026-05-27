'use client';

import { useState } from 'react';
import { Mail, Send, AlertCircle, CheckCircle } from 'lucide-react';

export function AdminDashboard() {
  const [testEmail, setTestEmail] = useState('tanguilan.vanryc@gmail.com');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const sendTestEmail = async () => {
    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/test-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: testEmail,
          letterUrl: window.location.origin,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus({
          type: 'error',
          message: `Error: ${data.details || data.error}`,
        });
      } else {
        setStatus({
          type: 'success',
          message: `✓ Test email sent to ${testEmail}`,
        });
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: `Network error: ${error instanceof Error ? error.message : 'Unknown'}`,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 w-96 bg-white rounded-lg shadow-2xl border border-slate-200 p-6 z-50">
      <div className="flex items-center gap-2 mb-4">
        <Mail className="w-5 h-5 text-slate-700" />
        <h3 className="font-semibold text-slate-900">Email Admin</h3>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Test Email Recipient
          </label>
          <input
            type="email"
            value={testEmail}
            onChange={(e) => setTestEmail(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-slate-500"
            placeholder="email@example.com"
          />
          <p className="text-xs text-slate-500 mt-1">
            Resend free tier: only emails verified in your Resend account
          </p>
        </div>

        <button
          onClick={sendTestEmail}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-2 rounded-md hover:bg-slate-800 disabled:opacity-50 font-medium transition"
        >
          <Send className="w-4 h-4" />
          {loading ? 'Sending...' : 'Send Test Email'}
        </button>

        {status.type && (
          <div
            className={`flex items-start gap-2 p-3 rounded-md ${
              status.type === 'success'
                ? 'bg-green-50 border border-green-200'
                : 'bg-red-50 border border-red-200'
            }`}
          >
            {status.type === 'success' ? (
              <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
            )}
            <p
              className={`text-sm ${
                status.type === 'success' ? 'text-green-800' : 'text-red-800'
              }`}
            >
              {status.message}
            </p>
          </div>
        )}

        <div className="border-t pt-3 mt-3">
          <p className="text-xs text-slate-500 space-y-1">
            <div>📅 <strong>Cron Automation:</strong> Every Oct 13 at midnight UTC</div>
            <div>📧 <strong>Recipient:</strong> madelynvillaflores2@gmail.com</div>
            <div>🔗 <strong>Endpoint:</strong> /api/cron/send-birthday-email</div>
          </p>
        </div>
      </div>
    </div>
  );
}

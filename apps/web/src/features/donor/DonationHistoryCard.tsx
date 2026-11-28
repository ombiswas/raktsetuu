import React, { useEffect, useState } from 'react';
import { apiFetch } from '../../lib/api/index.js';
import type { DonationHistoryItem } from './donor-types.js';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../components/ui/Card.js';
import { Eyebrow } from '../../components/ui/Eyebrow.js';
import { EmptyState } from '../../components/ui/EmptyState.js';
import { Skeleton } from '../../components/ui/Skeleton.js';

export function DonationHistoryCard(): React.ReactElement {
  const [donations, setDonations] = useState<DonationHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadDonations() {
      setIsLoading(true);
      setErrorMessage(null);
      try {
        const res = await apiFetch<{ donations: DonationHistoryItem[] }>('/api/v1/donors/me/donations');
        if (isMounted) {
          setDonations(res.donations || []);
        }
      } catch {
        if (isMounted) {
          setErrorMessage('Could not load donation history.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }
    loadDonations();
    return () => { isMounted = false; };
  }, []);

  return (
    <Card>
      <CardHeader>
        <Eyebrow size="sm">DONATION HISTORY</Eyebrow>
        <CardTitle className="mt-0.5">Verified Donation Record</CardTitle>
        <CardDescription>
          Donations officially verified by licensed regional blood banks. Each completed donation resets your 90-day cooldown.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            <Skeleton variant="text" className="w-full h-8" />
            <Skeleton variant="text" className="w-full h-8" />
            <Skeleton variant="text" className="w-full h-8" />
          </div>
        ) : errorMessage ? (
          <div role="alert" className="p-3 rounded-lg bg-[#ff7a17]/8 border border-[#ff7a17]/30 text-xs font-mono text-[#ffc285]">
            {errorMessage}
          </div>
        ) : donations.length === 0 ? (
          <EmptyState
            title="No donations recorded"
            description="Once a transfusion center logs your successful donation, it will appear here."
          />
        ) : (
          /* Clean custom table — avoids DataTable's generic styling */
          <div className="overflow-x-auto -mx-1">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-[#212327]">
                  <th className="text-left font-mono uppercase tracking-widest text-[10px] text-[#7d8187] pb-2 pr-4">DATE</th>
                  <th className="text-left font-mono uppercase tracking-widest text-[10px] text-[#7d8187] pb-2 pr-4">BLOOD BANK / FACILITY</th>
                  <th className="text-right font-mono uppercase tracking-widest text-[10px] text-[#7d8187] pb-2">UNITS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1a1c20]">
                {donations.map((item) => (
                  <tr key={item.id} className="group">
                    <td className="py-2.5 pr-4 font-mono text-[#7d8187] whitespace-nowrap">
                      {new Date(item.donatedAt).toLocaleDateString()}
                    </td>
                    <td className="py-2.5 pr-4 font-medium text-[#dadbdf]">{item.bloodBankName}</td>
                    <td className="py-2.5 text-right font-mono text-[#7d8187]">{item.units} unit(s)</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-[#212327]">
                  <td colSpan={2} className="pt-2.5 text-[10px] font-mono uppercase tracking-widest text-[#7d8187]">
                    Total donations
                  </td>
                  <td className="pt-2.5 text-right font-mono text-[#dadbdf] font-semibold">
                    {donations.reduce((sum, d) => sum + d.units, 0)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

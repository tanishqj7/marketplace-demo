'use client';

import { useEffect, useState } from 'react';
import { Clock, Flame } from 'lucide-react';
import { formatCountdown } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface AuctionTimerProps {
  endTime: string | Date;
  onEnd?: () => void;
  compact?: boolean;
}

export function AuctionTimer({ endTime, onEnd, compact = false }: AuctionTimerProps) {
  const [countdown, setCountdown] = useState(formatCountdown(endTime));

  useEffect(() => {
    const interval = setInterval(() => {
      const updated = formatCountdown(endTime);
      setCountdown(updated);
      if (updated.isEnded) {
        clearInterval(interval);
        onEnd?.();
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime, onEnd]);

  if (countdown.isEnded) {
    return <Badge variant="secondary">Auction Ended</Badge>;
  }

  const isUrgent = countdown.days === 0 && countdown.hours < 1;

  if (compact) {
    return (
      <div className={`flex items-center gap-1 text-sm font-mono ${isUrgent ? 'text-red-500' : 'text-foreground'}`}>
        <Clock className="w-3.5 h-3.5" />
        {countdown.days > 0 && <span>{countdown.days}d</span>}
        <span>{String(countdown.hours).padStart(2, '0')}:</span>
        <span>{String(countdown.minutes).padStart(2, '0')}:</span>
        <span>{String(countdown.seconds).padStart(2, '0')}</span>
      </div>
    );
  }

  return (
    <div className={`${isUrgent ? 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800' : 'bg-muted border-border'} border rounded-lg p-4`}>
      {isUrgent && (
        <div className="flex items-center gap-1 text-red-500 text-sm font-medium mb-2">
          <Flame className="w-4 h-4" />
          Ending Soon!
        </div>
      )}
      <p className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
        <Clock className="w-3 h-3" />
        Time Remaining
      </p>
      <div className="flex items-center gap-3">
        {countdown.days > 0 && (
          <div className="text-center">
            <div className={`text-2xl font-bold tabular-nums ${isUrgent ? 'text-red-500' : ''}`}>
              {String(countdown.days).padStart(2, '0')}
            </div>
            <div className="text-xs text-muted-foreground">Days</div>
          </div>
        )}
        <div className="text-center">
          <div className={`text-2xl font-bold tabular-nums ${isUrgent ? 'text-red-500' : ''}`}>
            {String(countdown.hours).padStart(2, '0')}
          </div>
          <div className="text-xs text-muted-foreground">Hours</div>
        </div>
        <div className={`text-2xl font-bold ${isUrgent ? 'text-red-500' : 'text-muted-foreground'}`}>:</div>
        <div className="text-center">
          <div className={`text-2xl font-bold tabular-nums ${isUrgent ? 'text-red-500' : ''}`}>
            {String(countdown.minutes).padStart(2, '0')}
          </div>
          <div className="text-xs text-muted-foreground">Mins</div>
        </div>
        <div className={`text-2xl font-bold ${isUrgent ? 'text-red-500' : 'text-muted-foreground'}`}>:</div>
        <div className="text-center">
          <div className={`text-2xl font-bold tabular-nums ${isUrgent ? 'text-red-500' : 'text-primary'}`}>
            {String(countdown.seconds).padStart(2, '0')}
          </div>
          <div className="text-xs text-muted-foreground">Secs</div>
        </div>
      </div>
    </div>
  );
}

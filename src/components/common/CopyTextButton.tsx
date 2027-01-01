import { useEffect, useState } from 'react';
import { usePlatform } from '../../context/PlatformContext';
import { copyText } from '../../utils/clipboard';
import { CopyButton } from './CopyButton';

interface CopyTextButtonProps {
  getText: () => string;
  label: string;
}

/** CopyButton with its own feedback state, including the failure message. */
export function CopyTextButton({ getText, label }: CopyTextButtonProps) {
  const { language } = usePlatform();
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = window.setTimeout(() => setStatus('idle'), 2400);
    return () => window.clearTimeout(timer);
  }, [status]);

  const failed =
    language === 'ar' ? 'تعذّر النسخ، انسخ يدوياً' : 'Could not copy, copy manually';

  return (
    <CopyButton
      copied={status === 'copied'}
      onCopy={async () =>
        setStatus((await copyText(getText())) ? 'copied' : 'failed')
      }
      label={status === 'failed' ? failed : label}
      copiedLabel={language === 'ar' ? 'تم النسخ' : 'Copied'}
    />
  );
}

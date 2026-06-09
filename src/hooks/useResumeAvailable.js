import { useEffect, useState } from 'react';
import siteConfig from '../config/siteConfig';

/**
 * Checks whether resume.pdf exists at the configured path.
 * When you upload public/assets/resume/resume.pdf, the download button activates automatically.
 */
export function useResumeAvailable() {
  const [available, setAvailable] = useState(siteConfig.resume.available);

  useEffect(() => {
    if (siteConfig.resume.available) {
      setAvailable(true);
      return;
    }

    let cancelled = false;

    fetch(siteConfig.resume.path, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled && res.ok) setAvailable(true);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  return available;
}

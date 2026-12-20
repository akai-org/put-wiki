import { useEffect, useRef, useState } from 'react';
import type { AccountSectionId } from '../accountSections';

const ACTIVE_LINE_OFFSET = 120; // px from the top, a bit under the header
const CLICK_LOCK_MS = 1000; // ignore scroll right after a click, page is still animating

export default function useActiveSection(ids: readonly AccountSectionId[]) {
  const [activeId, setActiveId] = useState<AccountSectionId>(ids[0]);
  const lockedUntil = useRef(0);

  useEffect(() => {
    function updateActiveSection() {
      if (Date.now() < lockedUntil.current) return;

      // last section can be too short to reach the line, so at the bottom it wins
      const isPageBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (isPageBottom) {
        setActiveId(ids[ids.length - 1]);
        return;
      }

      let current = ids[0];
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= ACTIVE_LINE_OFFSET) {
          current = id;
        }
      }
      setActiveId(current);
    }

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [ids]);

  function activateSection(id: AccountSectionId) {
    lockedUntil.current = Date.now() + CLICK_LOCK_MS;
    setActiveId(id);
  }

  return { activeId, activateSection };
}

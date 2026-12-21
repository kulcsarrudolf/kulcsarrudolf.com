import { useEffect, useState } from "react";

import {
  type TimeSince,
  getElapsedUnits,
  getTimeSince,
  unitLabel,
} from "@/features/wedding/married";
import { getNrContent } from "@/features/wedding/translations";
import { useTranslation } from "@/i18n/useTranslation";

interface WeddingLineProps {
  /**
   * Ends the loving atmosphere. Passed only to the newest wedding line while
   * that atmosphere is actually running, so an older block further up the
   * scrollback never shows a control that would do nothing.
   */
  onStop?: () => void;
}

/**
 * What the hidden `nr` command prints: who got married, when, and how long
 * ago that is, ticking once a second.
 * Nothing here announces the command; it is found by typing it.
 *
 * While the hearts are up it prints one more line, the way out of them. It is
 * a button rather than a note because a phone has no escape key.
 */
const WeddingLine = ({ onStop }: WeddingLineProps) => {
  const { lang } = useTranslation();
  const content = getNrContent(lang);

  // Null until the effect runs, so the server render and the first client
  // render agree on a count that is different every second.
  const [time, setTime] = useState<TimeSince | null>(null);

  useEffect(() => {
    setTime(getTimeSince());

    const interval = setInterval(() => setTime(getTimeSince()), 1000);
    return () => clearInterval(interval);
  }, []);

  const elapsed =
    time &&
    getElapsedUnits(time)
      .map(({ unit, value }) => `${value} ${unitLabel(content.labels[unit], value)}`)
      .join("  ·  ");

  return (
    <div className="flex flex-col gap-1 pl-[34px] text-gray-300">
      <p className="text-white">
        {content.names} <span className="text-rose-300">♥</span> {content.subtitle}
      </p>
      <p>{content.date}</p>
      {elapsed && <p className="tabular-nums text-rose-300">{content.marriedFor(elapsed)}</p>}
      {onStop && (
        <button
          type="button"
          onClick={onStop}
          className="mt-1 self-start text-gray-500 underline-offset-4 hover:text-gray-300 hover:underline"
        >
          {content.stopAtmosphere}
        </button>
      )}
    </div>
  );
};

export default WeddingLine;

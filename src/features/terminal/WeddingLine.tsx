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
 * What the hidden `nr` command prints: who got married, and since when.
 * Nothing here announces the command; it is found by typing it.
 *
 * While the hearts are up it prints one more line, the way out of them. It is
 * a button rather than a note because a phone has no escape key.
 */
const WeddingLine = ({ onStop }: WeddingLineProps) => {
  const { lang } = useTranslation();
  const content = getNrContent(lang);

  return (
    <div className="flex flex-col gap-1 pl-[34px] text-gray-300">
      <p className="text-white">
        {content.names} <span className="text-rose-300">♥</span> {content.subtitle}
      </p>
      <p>{content.date}</p>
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

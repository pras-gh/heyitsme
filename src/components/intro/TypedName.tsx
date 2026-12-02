export type CursorMode = "hidden" | "typing" | "blink" | "gone";

type Props = {
  words: readonly string[];
  /** How many letters (across all words, spaces excluded) are revealed. */
  count: number;
  cursor: CursorMode;
};

/**
 * The name, laid out in full from the first frame so nothing reflows while it types.
 * Letters are revealed by CSS (`.is-shown`); the cursor rides on the last revealed letter.
 * Purely presentational — timing lives in <Intro />.
 */
export default function TypedName({ words, count, cursor }: Props) {
  let index = 0;

  return (
    <p
      aria-hidden
      className="flex flex-wrap justify-center gap-x-[0.42em] gap-y-[0.18em] text-[clamp(2.1rem,5.4vw,4.75rem)] font-extralight leading-none uppercase select-none"
    >
      {words.map((word) => (
        <span key={word} className="inline-flex whitespace-nowrap">
          {Array.from(word).map((char) => {
            const i = index++;
            const side =
              count === 0 && i === 0 ? "before" : i === count - 1 ? "after" : null;

            return (
              <span
                key={i}
                className={`relative mx-[0.16em] inline-block ${i < count ? "is-shown" : ""}`}
              >
                <span className="glyph">{char}</span>
                {side && cursor !== "hidden" && (
                  <span className="cursor" data-side={side} data-mode={cursor} />
                )}
              </span>
            );
          })}
        </span>
      ))}
    </p>
  );
}

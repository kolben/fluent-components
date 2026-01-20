import { createElement } from "react";
import { AxisIllustrationProps, FluentIllustration } from "./types.js";
import { useIllustrationState } from "./useIllustrationState.js";

export const createFluentIllustrationCdn = (
  displayName: string,
  src: string
): FluentIllustration => {
  const Illustration = (props: AxisIllustrationProps) => {
    return createElement("img", {
      alt: displayName,
      src,
      ...useIllustrationState(props),
    });
  };
  Illustration.displayName = displayName;
  return Illustration;
};

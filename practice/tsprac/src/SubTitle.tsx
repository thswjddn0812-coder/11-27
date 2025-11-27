import type { SubTitleSize } from "./util/css";

type HeadingProps = { text: string; color: string; fontSize: `${SubTitleSize}px` };

const Subtitle = ({ color, fontSize, text }: HeadingProps) => {
  return <div style={{ color, fontSize }}>{text}</div>;
};

export default Subtitle;

type ButtonProps = {
  text: string;
  color: "black" | "grey";
  backgroundColor: "#1AD4C5" | "#BBBABA" | "#FF9093";
};

const Button = (props: ButtonProps) => {
  return <button style={{ backgroundColor: props.backgroundColor, color: props.color }}>{props.text}</button>;
};

export default Button;

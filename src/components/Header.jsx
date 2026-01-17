import "./Header.css";
import Logo from "../Logo/Logo";

export default function Header() {
  return (
    <div className="header">
      <Logo />
      <div className="heading">Website Heading</div>
    </div>
  );
}

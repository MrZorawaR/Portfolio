import Link from "next/link";
import Nav from "./Nav";
import { Button } from "./ui/button";
import MobileNav from "./MobileNav";
import Image from "next/image";

const Header = () => {
  return (
    <header className="py-8 text-white">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/">
          <Image
            src="/assets/logooo.png"
            alt="Nitish Chaudhary"
            width={64}
            height={64}
          />
        </Link>
        <div className="hidden xl:flex items-center gap-10">
          <Nav />
          <Link href="/contact">
            <Button>Contact</Button>
          </Link>
        </div>

        <div className="xl:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;


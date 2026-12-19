"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const pathname = usePathname();

  const links = (
    <>
      <li>
        <Link href="/" className={pathname === "/" ? "text-green-500" : ""}>
          Home
        </Link>
      </li>
      <li>
        <Link
          href="/about"
          className={pathname === "/about" ? "text-green-500" : ""}
        >
          About
        </Link>
      </li>
      <li>
        <Link
          href="/contact"
          className={pathname === "/contact" ? "text-green-500" : ""}
        >
          Contact
        </Link>
      </li>
      <li>
        <Link
          href="/dashboard"
          className={pathname === "/dashboard" ? "text-green-500" : ""}
        >
          Dashboard
        </Link>
      </li>
      <li>
        <Link
          href="/users"
          className={pathname === "/users" ? "text-green-500" : ""}
        >
          Users
        </Link>
      </li>
    </>
  );

  return (
    <>
      <div className="navbar bg-base-100 shadow-sm">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <GiHamburgerMenu size={20}></GiHamburgerMenu>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <Link href="/">
            <button className="btn btn-ghost text-xl">Create Next App</button>
          </Link>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end">
          <a className="btn">Login</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;

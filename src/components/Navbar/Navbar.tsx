import Link from "next/link";

function Navbar() {
  return (
    <nav className="bg-emerald-300 fixed w-full z-20 top-0 inset-s-0 border-b border-default ">
      <div className="max-w-xl flex flex-wrap items-center justify-between mx-auto p-4 text-emerald-800">
        <Link className="flex items-center" href="/">
          <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
            Archie Anderson
          </span>
        </Link>
        <div className="hidden w-full md:block md:w-auto" id="navbar-default">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
            <li>
              <Link className="" href={"/about"}>
                About
              </Link>
            </li>
            <li>
              <Link className="" href={"/projects"}>
                Projects
              </Link>
            </li>
            <li>
              <Link className="" href={"/experience"}>
                Experience
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

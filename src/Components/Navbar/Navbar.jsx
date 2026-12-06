import { dollarIcon, logo } from "../../assets/Images";
import "./Navbar.css";

const navItems = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "Fixture",
    path: "/fixture",
  },
  {
    id: 3,
    name: "Teams",
    path: "/teams",
  },
  {
    id: 4,
    name: "Schedules",
    path: "/schedules",
  },
];

const Navbar = () => {
  return (
    <>
      <section className="section-navbar pt-4">
        <div className="global-padding">
          <div className="container-regular">
            <div className="navigation_content">
              <div className="navbar justify-between p-0">
                <div className="navbar-start">
                  <div className="dropdown">
                    <div
                      tabIndex={0}
                      role="button"
                      className="btn btn-ghost lg:hidden"
                    >
                      <svg
                        aria-label="Menu"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        {" "}
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M4 6h16M4 12h8m-8 6h16"
                        />{" "}
                      </svg>
                    </div>
                    <ul
                      tabIndex={-1}
                      className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
                    >
                      {navItems.map((navItem) => (
                        <li key={navItem.id}>
                          <a
                            className="navbar_link font-sora text-regular text-bpl/70"
                            href={navItem.path}
                          >
                            {navItem.name}
                          </a>{" "}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <a className="navbar_logo" href="/">
                    <img
                      className="w-[77.16px] h-[72px]"
                      src={logo}
                      alt="Website Logo"
                    />
                  </a>
                </div>
                <div className="navbar-end gap-12">
                  <div className="navbar-end hidden lg:flex">
                    <ul className="flex gap-12">
                      {navItems.map((navItem) => (
                        <li key={navItem.id}>
                          <a
                            className="navbar_link font-sora text-regular text-bpl/70"
                            href={navItem.path}
                          >
                            {navItem.name}
                          </a>{" "}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="">
                    <a className="border border-outline border-bpl/10 flex gap-2.5 rounded-xl px-4 py-3 md:px-5 md:py-4 text-regular font-semibold cursor-pointer hover:bg-bpl/2">
                      <div className="flex items-center gap-0.5">
                        <span>0</span>
                        <span>Coin</span>
                      </div>
                      <img
                        className="w-5 h-5"
                        src={dollarIcon}
                        alt="Dollar Icon"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Navbar;

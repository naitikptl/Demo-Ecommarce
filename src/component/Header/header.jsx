import { useNavigate, Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../Header/header.css";

import search from "/search-logo.svg";
// add lucide icon

import {
  ShoppingCart,
  BellDot,
  UserRound,
  Heart,
  Search,
  X,
  LogOut,
  User,
  ChevronRight,
  Package,
  Settings,
  MessageCircleQuestionMark,
} from "lucide-react";

import { useAuth } from "../ContextAPI/authContext";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const ShowCetegory = ["/", "/home", "/cetegory"].includes(location.pathname);

  const { user, isLoggedIn, logOutUser } = useAuth();

  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleNavigate = (path) => {
    navigate(path);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    isLoggedIn();
  }, []);

  const LogOutUser = () => {
    logOutUser();
  };

  console.log(user, " user id");

  return (
    <>
      <header>
        <nav className="navbar flex flex-wrap  max-w-full h-16 px-22  relative items-center justify-between gap-4 ">
          <div className="logo-icon order-1 shrink-0">
            <button className="logo-btn" onClick={() => handleNavigate("/")}>
              <img
                src="/web-logo.svg"
                alt="website-logo"
                className="site-logo"
              />
            </button>
          </div>
          <div className="search-box flex  w-full h-10 px-4 gap-4 md:max-w-xl md:flex-1 order-3 md:order-2  items-center ">
            <Search size={18} strokeWidth={1.75} />
            <div className="input-box" contentEditable="true"></div>
          </div>
          <div className="order-2  py-[5px]  flex gap-4 md:gap-4 items-center ">
            <button className="h-btn hidden border-0 md:flex">
              <Heart className="heading-icons" size={22} strokeWidth={1.75} />
            </button>

            <button
              className="h-btn border-0"
              onClick={() => handleNavigate("/cart")}
            >
              <ShoppingCart size={22} strokeWidth={1.75} />
            </button>
            <button className="h-btn border-0">
              <BellDot size={22} strokeWidth={1.75} />
            </button>

            <button
              className=" flex items-center justify-center border rounded-full py-1.5 pl-1 pr-2 m-1 gap-3 "
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <UserRound size={20} strokeWidth={1.5} />
              <span className="text-sm"> My Account</span>
            </button>

            <div className="profile-bar">
              <div
                className={`profile-overlay ${isProfileOpen ? "active" : ""}`}
                onClick={() => setIsProfileOpen(false)}
              ></div>

              <div
                className={`profile-dropdown ${isProfileOpen ? "active" : ""}`}
              >
                <header className="profile-header">
                  <div className="flex items-center gap-4">
                    <div className="h-9 w-9 rounded-full flex items-center justify-center  bg-slate-200">
                      <UserRound size={20} strokeWidth={1.5} />
                    </div>
                    <h2>My Account</h2>
                  </div>

                  <button
                    className="h-9 w-9 flex items-center justify-center border rounded-full border-slate-200"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <X size={16} />
                  </button>
                </header>

                <div className="flex-1">
                  {user ? (
                    <div className="profile-row p-5 space-y-6">
                      <div>
                        <p className="text-[12px] text-slate-500 mb-2">
                          YOUR ACCOUNT
                        </p>
                        <button
                          className="profile-btn w-full flex items-center justify-between p-2 rounded-md"
                          onClick={() => {
                            handleNavigate("/profile");
                            setIsProfileOpen(false);
                          }}
                        >
                          <div className="flex flex-cols items-center gap-3">
                            <div className="h-9 w-9 flex items-center justify-center bg-slate-200 rounded-md">
                              <User size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-left">
                                Profile
                              </p>
                              <p className="text-xs text-slate-500">
                                Edite profile, Address
                              </p>
                            </div>
                          </div>

                          <ChevronRight size={18} color="#64748b" />
                        </button>
                        <button
                          className="profile-btn w-full flex items-center justify-between p-2 rounded-md"
                          onClick={() => {}}
                        >
                          <div className="flex flex-cols items-center gap-3">
                            <div className="h-9 w-9 flex items-center justify-center bg-slate-200 rounded-md">
                              <Package size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-left">
                                My Order
                              </p>
                              <p className="text-xs text-slate-500">
                                Track & view order history
                              </p>
                            </div>
                          </div>

                          <ChevronRight size={18} color="#64748b" />
                        </button>
                        <button
                          className="profile-btn w-full flex items-center justify-between p-2 rounded-md"
                          onClick={() => {}}
                        >
                          <div className="flex flex-cols items-center gap-3">
                            <div className="h-9 w-9 flex items-center justify-center bg-slate-200 rounded-md">
                              <Heart size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-left">
                                Wishlist & favorites
                              </p>
                              <p className="text-xs text-left text-slate-500">
                                2 items saved
                              </p>
                            </div>
                          </div>

                          <ChevronRight size={18} color="#64748b" />
                        </button>
                      </div>
                      <div>
                        <p className="text-[12px] text-slate-500 mb-2">
                          PREFERENCES & SUPPORT
                        </p>
                        <button
                          className="profile-btn w-full flex items-center justify-between p-2 rounded-md"
                          onClick={() => {}}
                        >
                          <div className="flex flex-cols items-center gap-3">
                            <div className="h-9 w-9 flex items-center justify-center bg-slate-200 rounded-md">
                              <Settings size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-left">
                                Settings & security
                              </p>
                              <p className="text-xs text-slate-500">
                                Password, notifications
                              </p>
                            </div>
                          </div>
                          <ChevronRight size={18} color="#64748b" />
                        </button>
                        <button
                          className="profile-btn w-full flex items-center justify-between p-2 rounded-md"
                          onClick={() => {}}
                        >
                          <div className="flex flex-cols items-center gap-3">
                            <div className="h-9 w-9 flex items-center justify-center bg-slate-200 rounded-md">
                              <MessageCircleQuestionMark size={16} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-left">
                                Help & FAQs
                              </p>
                              <p className="text-xs text-left text-slate-500">
                                Customer support
                              </p>
                            </div>
                          </div>

                          <ChevronRight size={18} color="#64748b" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="profile-row px-5 ">
                      <div className="flex p-5 border border-slate-200/80 rounded-xl ">
                        <div className=" items-center justify-center">
                          <h3>Wellcome !</h3>
                          <p className="text-sm  mt-1.5 leading-relaxed">
                            Sign in to access your orders, track shipments, and
                            save items to your wishlist.
                          </p>
                          <button
                            className="auth-btn flex items-center mt-4 text-sm justify-center border border-slate-200 rounded-full"
                            onClick={() => {
                              handleNavigate("/login");
                              setIsProfileOpen(false);
                            }}
                          >
                            Sign in / Register
                          </button>
                          <div className="text-sm flex items-center justify-center mt-4">
                            New Customer ?{" "}
                            <button
                              className="underline"
                              onClick={() => {
                                handleNavigate("/register");
                                setIsProfileOpen(false);
                              }}
                            >
                              Create Account{" "}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                <div className="h-18 w-full p-4 flex items-center border-t border-slate-200">
                  <button
                    className="rounded-md flex gap-3 p-3 "
                    onClick={LogOutUser}
                  >
                    <LogOut />
                    Log Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
      {ShowCetegory && (
        <div className="cetegory-list hidden sm:flex">
          <button onClick={() => navigate("/cetegory")}> All Cetegory</button>
          <button>Deals</button>
          <button>Best Seller</button>
          <button>New Arrivale</button>
          <button>Electronics</button>
          <button>Sport</button>
          <button>Home & Living</button>
          <button>Beauty</button>
          <button>Fashion</button>
          <button>Mobiles</button>
        </div>
      )}
    </>
  );
}
export default Header;

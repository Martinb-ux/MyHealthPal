import Link from "next/link";

export default function Navbar() {
  return (
    <div className="z-40 sticky top-4 flex py-4 w-full justify-between items-center bg-myblue rounded-full mt-4 px-8">
      <Link href="/" className="font-bold text-white hover:opacity-80 transition-opacity">
        myhealthpal
      </Link>
      <div className="flex items-center gap-3">
        <Link href="/" aria-label="Home">
          <div className="btn btn-circle btn-ghost border-white">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z"/></svg>
          </div>
        </Link>
        <Link href="/about-us" aria-label="About Us">
          <div className="btn btn-circle btn-ghost border-white">
            <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e8eaed"><path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm-40-160h80v-240h-80v240Zm40 360q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"/></svg>
          </div>
        </Link>
        <Link
          href="/local-healthcare"
          className="btn rounded-full btn-ghost flex justify-center items-center gap-2 text-white border-white bg-myblue"
        >
          <p className="hidden md:block">Local Healthcare</p>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" height="24px" width="24px" fill="#e8eaed"><path d="M160-80q-33 0-56.5-23.5T80-160v-480q0-33 23.5-56.5T160-720h160v-80q0-33 23.5-56.5T400-880h160q33 0 56.5 23.5T640-800v80h160q33 0 56.5 23.5T880-640v480q0 33-23.5 56.5T800-80H160Zm0-80h640v-480H160v480Zm240-560h160v-80H400v80ZM160-160v-480 480Zm280-200v120h80v-120h120v-80H520v-120h-80v120H320v80h120Z"/></svg>
        </Link>
      </div>
    </div>
  );
}
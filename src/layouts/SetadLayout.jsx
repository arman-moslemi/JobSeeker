
import { Outlet } from "react-router-dom";
import { SetadSideBar, SetadTopBar } from "../components";
import { useState, useRef, useEffect } from "react";
const SetadLayout = () => {

    const [isOpen, setIsOpen] = useState(false);
    const sidebarRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                isOpen &&
                sidebarRef.current &&
                !sidebarRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isOpen]);

    return (
        <>
            <div className="w-full flex">
                <div ref={sidebarRef}>
                    <SetadSideBar setIsOpen={setIsOpen} isOpen={isOpen} />
                </div>
                <div className="w-full pb-28">
                    <div className="w-full"><SetadTopBar setIsOpen={setIsOpen} /></div>
                    <Outlet />
                </div>
            </div>
        </>
    )
}

export default SetadLayout;
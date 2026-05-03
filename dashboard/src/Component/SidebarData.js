import React from "react";
import * as FaIcons from "react-icons/fa";
// import * as AiIcons from "react-icons/ai";
import * as IoIcons from "react-icons/io";
import * as RiIcons from "react-icons/ri";
import * as mdIcons from  "react-icons/md";
import * as AiIcons from "react-icons/ai";
export const SidebarData = [
    {
        title: "Dashboard",
        path: "/dashboard",
        icon: <mdIcons. MdDashboard  />,
        iconClosed: <RiIcons.RiArrowDownSFill />,
        iconOpened: <RiIcons.RiArrowUpSFill />   
    },


    {
        title: "Resources",
        path: "/Resources",
        icon: <AiIcons.AiFillHome />,
        iconClosed: <RiIcons.RiArrowDownSFill />,
        iconOpened: <RiIcons.RiArrowUpSFill />,  
    },
    {
        title: "Tabledata",
        path: "/Tabledata",
        icon: <IoIcons.IoIosPaper />,
        iconClosed: <RiIcons.RiArrowDownSFill />,
        iconOpened: <RiIcons.RiArrowUpSFill />,

        
    },
    {
        title: "Contact",
        path: "/Contactus",
        icon: <FaIcons.FaPhone />,
    },
   
    // {
    //     title: "Logout",
    //     path: "/Logout",
    //     icon: <mdIcons.MdLogout />,
    // },
];
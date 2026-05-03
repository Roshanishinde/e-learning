import React, { useState } from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import * as FaIcons from "react-icons/fa";
import * as AiIcons from "react-icons/ai";
import { SidebarData } from "./SidebarData";
import SubMenu from "../Component/Submenu";
import { IconContext } from "react-icons/lib";

const Nav = styled.div`
  background: #0fb1d2ff;
  height: 60px;
  display: flex;
  align-items: center;
  padding: 0 1rem;
`;

const NavIcon = styled(Link)`
  font-size: 2rem;
  color: white;
  display: flex;
  align-items: center;
  margin-right: auto;
  cursor: pointer;
`;

const SidebarNav = styled.nav`
  background: #0fb1d2ff;
  width: 250px;
  height: 100vh;
  position: fixed;
  top: 0;
  left: ${({ sidebar }) => (sidebar ? "0" : "-100%")};
  transition: left 350ms ease;
  z-index: 1001;
`;

const SidebarWrap = styled.div`
  width: 100%;
`;

const Logo = styled.h1`
  margin: 0 auto;
  color: black;
  font-family: "Times New Roman", Times, serif;
  font-size: 22px;
  @media (max-width: 768px) {
    font-size: 18px;
  }
`;

const Overlay = styled.div`
  display: ${({ sidebar }) => (sidebar ? "block" : "none")};
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.5);
  z-index: 1000;
`;

const Sidebar = () => {
  const [sidebar, setSidebar] = useState(false);

  const showSidebar = () => setSidebar(!sidebar);

  const handleSidebarAction = () => {
    setSidebar(false);
  };

  return (
    <IconContext.Provider value={{ color: "#fff" }}>
      <Nav>
        <NavIcon to="#">
          <FaIcons.FaBars onClick={showSidebar} />
        </NavIcon>
      
      </Nav>

      {/* ✅ Dark overlay */}
      <Overlay sidebar={sidebar} onClick={() => setSidebar(false)} />

      <SidebarNav sidebar={sidebar}>
        <SidebarWrap>
          <NavIcon to="#">
            <AiIcons.AiOutlineClose onClick={showSidebar} />
          </NavIcon>
          {SidebarData.map((item, index) => (
            <SubMenu key={index} item={item} onAction={handleSidebarAction} />
          ))}
        </SidebarWrap>
      </SidebarNav>
    </IconContext.Provider>
  );
};

export default Sidebar;

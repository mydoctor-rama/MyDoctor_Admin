import React from 'react';
import "./header.css";
import { Link } from "react-router-dom";
import { Button, Container, Navbar, Nav, Form, NavDropdown } from 'react-bootstrap';
// icons
import { GoSidebarCollapse } from "react-icons/go";
import { CiSearch } from "react-icons/ci";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineFlagCircle } from "react-icons/md";
import { FiMoon } from "react-icons/fi";
import { GoScreenFull } from "react-icons/go";
import { IoIosNotificationsOutline } from "react-icons/io";
// png
import user from "../../../assets/avatar/user-1.png";


function Header() {
    return (
        <header>
            <Navbar expand="lg" className="nav_bg">
                <Container fluid>
                    <div className="nav_left_sidebar_btn">
                        <Nav.Link as={Link} to="#"><GoSidebarCollapse className='nav_left_sidebar_icon' /></Nav.Link>
                    </div>
                    <Form className="d-flex">
                        <Form.Control
                            type="search"
                            placeholder="Search here..."
                            className="me-2"
                            aria-label="Search"
                        />
                        <Button style={{ background: 'transparent', border: 'none',  marginLeft: '-15px' }} className='nav_search_btn'><CiSearch className='nav_search_icon'/></Button>
                    </Form>
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav
                            className="ms-auto my-2 my-lg-0"
                            style={{ maxHeight: '100px' }}
                            navbarScroll
                        >
                            <div className="nav_btns">
                                <div className="nav_btn">
                                    <MdOutlineFlagCircle className="nav_icon" />
                                    <NavDropdown id="navbarScrollingDropdown">
                                        <NavDropdown.Item as={Link} to="#action3">IND </NavDropdown.Item>
                                        <NavDropdown.Item as={Link} to="#action4">ENG </NavDropdown.Item>
                                    </NavDropdown>
                                </div>
                                <div className="nav_btn">
                                    <Nav.Link as={Link} to="#action2"><FiMoon className='nav_icon' /></Nav.Link>
                                </div>
                                <div className="nav_btn">
                                    <IoIosNotificationsOutline className="nav_icon" />
                                    <NavDropdown id="navbarScrollingDropdown">
                                        <NavDropdown.Item as={Link} to="#action3">Action</NavDropdown.Item>
                                        <NavDropdown.Item href="#action4">
                                            Another action
                                        </NavDropdown.Item>
                                        <NavDropdown.Divider />
                                        <NavDropdown.Item href="#action5">
                                            Something else here
                                        </NavDropdown.Item>
                                    </NavDropdown>
                                </div>
                                <div className="nav_btn">
                                    <Nav.Link href="#action2"><GoScreenFull className="nav_icon" /></Nav.Link>
                                </div>
                                <div className="nav_btn ">
                                    <div className="user_btn">
                                        <div>
                                            <img src={user} alt="user_img" className="nav_icon user_img" />
                                            <NavDropdown id="navbarScrollingDropdown">
                                                <NavDropdown.Item as={Link} to="#action3">Action</NavDropdown.Item>
                                                <NavDropdown.Item as={Link} to="#action4">
                                                    Another action
                                                </NavDropdown.Item>
                                                <NavDropdown.Divider />
                                                <NavDropdown.Item as={Link} to="#action5">
                                                    Something else here
                                                </NavDropdown.Item>
                                            </NavDropdown>
                                        </div>
                                        <div className='user_details'>
                                            <div className='user'>Quantam Brize</div>
                                            <div>Admin</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Nav>
                    </Navbar.Collapse>
                    <div className='nav_setting'>
                                <Nav.Link as={Link} to="#action2"><IoSettingsOutline className='nav_setting_icon' /></Nav.Link>
                            </div>
                </Container>
            </Navbar>
        </header>
    )
}

export default Header
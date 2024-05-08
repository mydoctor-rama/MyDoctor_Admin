// import React from 'react';
// import "./header.css";
// import {Link} from "react-router-dom";
// import { Button, Container, Navbar, Nav, Form, NavDropdown } from 'react-bootstrap';
// // icons
// import { GoSidebarCollapse } from "react-icons/go";
// import { CiSearch } from "react-icons/ci";
// import { IoSettingsOutline } from "react-icons/io5";
// import { MdOutlineFlagCircle } from "react-icons/md";
// import { FiMoon } from "react-icons/fi";
// import { GoScreenFull } from "react-icons/go";
// import { IoIosNotificationsOutline } from "react-icons/io";


// function Header() {
//   return (
//     <header>
//       <Navbar expand="lg" className="bg-body-tertiary">
//         <Container fluid>
//           <Navbar.Brand as={Link} to="#"><GoSidebarCollapse /></Navbar.Brand>
//           <Form className="d-flex">
//             <Form.Control
//               type="search"
//               placeholder="Search"
//               className="me-2"
//               aria-label="Search"
//             />
//             <Button variant="outline-success"><CiSearch /></Button>
//           </Form>
//           <Navbar.Toggle aria-controls="navbarScroll" />
//           <Navbar.Collapse id="navbarScroll">
//             <Nav
//               className="ms-auto my-2 my-lg-0"
//               style={{ maxHeight: '100px' }}
//               navbarScroll
//             >
//               <div className="nav_btn">
//                 <MdOutlineFlagCircle className="nav_icon"/>
//                 <NavDropdown id="navbarScrollingDropdown">
//                   <NavDropdown.Item as={Link} to="#action3">Action</NavDropdown.Item>
//                   <NavDropdown.Item as={Link} to="#action4">
//                     Another action
//                   </NavDropdown.Item>
//                   <NavDropdown.Divider />
//                   <NavDropdown.Item as={Link} to="#action5">
//                     Something else here
//                   </NavDropdown.Item>
//                 </NavDropdown>
//               </div>
//               <div className="nav_btn">
//               <Nav.Link as={Link} to="#action2"><FiMoon className='nav_icon'/></Nav.Link>
//               </div>
//               <div className="nav_btn">
//                 <IoIosNotificationsOutline className="nav_icon"/>
//                 <NavDropdown id="navbarScrollingDropdown">
//                   <NavDropdown.Item as={Link} to="#action3">Action</NavDropdown.Item>
//                   <NavDropdown.Item href="#action4">
//                     Another action
//                   </NavDropdown.Item>
//                   <NavDropdown.Divider />
//                   <NavDropdown.Item href="#action5">
//                     Something else here
//                   </NavDropdown.Item>
//                 </NavDropdown>
//               </div>
//               <div className="nav_btn">
//               <Nav.Link href="#action2"><GoScreenFull className="nav_icon"/></Nav.Link>

//               </div>
//               <NavDropdown title="Link" id="navbarScrollingDropdown">
//                 <NavDropdown.Item as={Link} to="#action3">Action</NavDropdown.Item>
//                 <NavDropdown.Item as={Link} to="#action4">
//                   Another action
//                 </NavDropdown.Item>
//                 <NavDropdown.Divider />
//                 <NavDropdown.Item as={Link} to="#action5">
//                   Something else here
//                 </NavDropdown.Item>
//               </NavDropdown>
//               <Nav.Link as={Link} to="#action2"><IoSettingsOutline/></Nav.Link>
//             </Nav>

//           </Navbar.Collapse>
//         </Container>
//       </Navbar>
//     </header>
//   )
// }

// export default Header
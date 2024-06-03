import React, { useEffect, useState } from 'react';
import "./navbar.css";
import { Link, NavLink } from 'react-router-dom';
import logo from "../../../assets/brand_logo.png";
import profile_img from "../../../assets/profile_img.png";
import share from "../../../assets/share_icon.png";
import call from "../../../assets/call_icon.png";
import { GiShoppingCart } from "react-icons/gi";
import { CgProfile } from "react-icons/cg";
import { IoHomeOutline } from "react-icons/io5";
import { IoMdNotificationsOutline } from "react-icons/io";


function Navbar() {
	const [isScrolled, setIsScrolled] = useState(false);

	useEffect(() => {
		window.onscroll = () => {
			setIsScrolled(window.scrollY === 0 ? false : true)
		}
		return () => {
			window.onscroll = null;
		}

	}, []);



	return (
		<>
			<div className='navTop_container '>
				<div className="mobile_only">
					<div className="navTop_wrapper">
						<div className="col_left">
							<Link to="/"><img src={logo} className='brand_logo' alt="brand_logo" /></Link>
							<h1 className='brand_name'>Adilabad App</h1>
						</div>
						<div className="col_right">
							<Link to="/"><img src={share} className='icon' alt="share_icon" /></Link>
							<Link to="/"><img src={call} className='icon call_icon' alt="call_icon" /></Link>
						</div>
					</div>
				</div>
			</div>

			{/*DESKTOP & MOBILE HEADER SECTION START */}
			<header className={`${'header'} ${isScrolled === true ? 'onScroll' : ''}`} id="header">
				<nav className="nav">
					<div>
						<Link to="/" className="brand_logo header_brand_logo">
							<div className="brand">
								<img src={logo} className="brand_logo" alt="brand_logo" />
								<span>Adilabad App</span>
							</div>
						</Link>
					</div>

					<div className="nav__menu">
						<ul className="nav__list">
							<li className="nav__item">
								<NavLink to="/" className="nav__link">
									<img src='https://s3-alpha-sig.figma.com/img/7589/01d1/e0c8eab2f8b8748c4e7f5321e0ea901a?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=VujifsFeHRJcOEy9Q196aXKezPfFdWqV-kWbPbm3JB5D5l-ilPtJ6tKNYWoLmHgXTbw7GSlhduSV-5kZCtkMOtmcoWzeUCFIueBwNnL7u7VkZxsW4LA6WT3uefLiKoz~IRH04-gKguvMM-SAfavd0m1KHkiUKFF6oRGy3IYQm5~cKJRwda~OF4s7oS6NHD3gMsY~UAyB~F1GORBhxYyUoTVWlbmKsvqGjQktozT8F-EWH7vLQcmyzdiOeF1~ab~v7K1hfSX9FyaJ8AoHUyr2VwEZcYqU6i7X6kkMADvEvoss-BUkj9pvbZezv9qNAT-BMCo-elAIWxpTVd1CWWkgDQ__' className="nav_logo" />
									<span>Home</span>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/" className="nav__link">
									<img src='https://s3-alpha-sig.figma.com/img/d2a4/68f2/5911158d6edbfcd48d7c36b5af61fca7?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=X3nq1BkQio611949om3IgeGlKhO0llxX9UDvzCreAxJLWRO2yR~G~4xBgC-vvoIcEY-fNb3XkfDfh~PbErpEcBHF2Jju-qz48yYQENLDb0jayE7~swpf2a3qmUndEsFNYcirOTmegtluI2jGTlaokO3avYEAEvBPSNrsBJLDmGLZF4q~lb1~iQGYnkh69QGyUOGZ4Tp8xV7eocW-ak5NRy0wI-ULEHE~9Oc587RywWWzk5XIUfWVNnW-rTvJDiJufTdLiVxC5ugK88sRZV52mHBScxlbe4viPUy4P0wdsTPlsC8HMyJZ5sWzKVUIYqUZSyLS~09RpUpyuJimc6Nu6A__' className="nav_logo" />
									<div className='Notification'>
										<span>Notification</span>
									</div>
								</NavLink>
							</li>
							<li className="nav__item">
								<NavLink to="/" className="nav__link">
									<span className='desktop_only'>Store</span>

									<img src='https://s3-alpha-sig.figma.com/img/1833/2faa/f66343baaf18bae73ae49712233f085c?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=GGK0HKRaBrV8YRXc9fS8M43Fgk5OeSWdHFxVHjdBPGO3EUuxPWuvff2TdeXES3nk618Q4-kjmRJM12sF34SpRQzfAe47cN3rwtZBe-v6gTclHIMcMVIbUcxhQw4~dP6WAk1yNVVWqeH7vnUNJp2IXYpKxn7uTC4ZAyNlygGkcb89uKpLvtR3XKXEA1SR-hZnWVm1ZSlaliKn4xy8YdlhPS15tks3NqS0adCw6fxI3qwQxRv1yhaoo9sFGzx15KUiVnGYNiJOkfBNeNiVpsSY0zQUPPAYlQSQ6bKZUEGSc96iFSA1HRdkZ4oQLNQ~Vr4OAPs8XoGiHHPTmbXLDO5H1w__' className="nav_logo" />

									<span className="mob_only">My Orders</span>
								</NavLink>
							</li>

							<li className="nav__item">
								<NavLink to="/" className="nav__link">
									<span className='desktop_only'>Category</span>

									<img src='https://s3-alpha-sig.figma.com/img/df84/d6a0/5116e12a8a06604f9edce3d25964206b?Expires=1718582400&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=mfKbrZefvhclenp54JNY9vARpBc-hp4SBF2IhmN9iD3D2dBVvctj-b1V3bN8Q-hEiMDKCNyu7PqTXYnrw7khxOC1iZa8USvQc7wmMNbo6IJexZYPBQjMH2SSVSW3NyhstTTtihMMmDT2tJ3KVLVn4gjh7b4KzmPbD97nScKgto5DjDToymfqeMJKGePnYUtwQutVKRd7W3Gwq-Lx8tpodkSbxTcThEGG1iTp1SMFLKjHsW2tn0oonCySh8Fjhy0hjZs3ni7f6sIAFP2vbtZgqth97bXXQf0MBlzJBpy9~xo0JSlbvh78xLK49KVIZLD88Uh3cA4ew1y4s0PIhcHkng__' className="nav_logo" />

									<span className="mob_only">My Profile</span>
								</NavLink>
							</li>


						</ul>
					</div>

					<div className='contact_btn'>
						<button>Contact Us</button>
					</div>

					<div>
						<Link to="/">
							<img src={profile_img} className="profile_img" alt="brand_logo" />
						</Link>
					</div>
				</nav>
			</header>
			{/* HEADER SECTION END */}
		</>
	)
}

export default Navbar
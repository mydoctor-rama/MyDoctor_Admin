// import React, { useEffect, useState } from 'react'
// import './HomeCategoryRoundCard.css';
// import { AiOutlineDown } from "react-icons/ai";




// const HomeCategoryRoundCard = ({ categories }) => {
//     const [isCollapsed, setCollapsed] = useState(true);

//     let handleViewMore = () => {
//         setCollapsed(!isCollapsed)
//     }

//     const [viewportSize, setViewportSize] = useState({
//         width: window.innerWidth,
//         height: window.innerHeight
//     });
//     const getListLength = (width) => {
//         switch (true) {
//             case width < 235:
//                 return 3;
//             case width < 310:
//                 return 5;
//             case width < 385:
//                 return 7;
//             case width < 465:
//                 return 9;
//             case width < 535:
//                 return 11;
//             case width < 545:
//                 return 12;
//             case width < 610:
//                 return 13;
//             case width <= 624:
//                 return 14;
//             case width < 625:
//                 return 15;
//             case width < 685:
//                 return 15;
//             case width < 705:
//                 return 16;
//             case width < 762:
//                 return 17;
//             case width < 782:
//                 return 18;
//             default:
//                 return 18;
//         }
//     };

//     const [listLength, setListLength] = useState(getListLength(window.innerWidth));

//     useEffect(() => {
//         const handleResize = () => {
//             const newSize = {
//                 width: window.innerWidth,
//                 height: window.innerHeight
//             };
//             setViewportSize(newSize);
//             setListLength(() => getListLength(newSize.width));
//         };

//         window.addEventListener('resize', handleResize);

//         // Cleaning up event listener on component unmount
//         return () => {
//             window.removeEventListener('resize', handleResize);
//         };
//     }, []); // Empty dependency array ensures this effect runs only once on mount

//     return (
//         <>
//             <div className={'mainCon' + (isCollapsed ? ' collapseView' : '')}>
//                 {categories.map((category, index) => (
//                     <React.Fragment key={index}>
//                         {index === listLength ? (
//                             <div className={'ViewMoreBtn' + (!isCollapsed ? ' ViewMoreBtnShowHide' : '')} onClick={handleViewMore}>
//                                 <AiOutlineDown className='viewMoreIcon' />
//                                 <p>View More</p>
//                             </div>
//                         ) : null}
//                         <div className='cardCon'>
//                             <img src={category.img} alt="" />
//                             <p>{category.name}</p>
//                         </div>

//                     </React.Fragment>
//                 ))}
//                 <div className={'ViewMoreBtn rotate' + (isCollapsed ? ' ViewMoreBtnShowHide' : '')} onClick={handleViewMore}>
//                     <AiOutlineDown className='viewMoreIcon rotate' />
//                     <p>View More</p>
//                 </div>
//             </div>
//         </>

//     );
// };

// export default HomeCategoryRoundCard;

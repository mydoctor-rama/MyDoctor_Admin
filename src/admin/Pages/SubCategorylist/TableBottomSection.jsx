import React from 'react';
import { Link } from 'react-router-dom';

function TableBottomSection() {
    return (
        <>
            <div className="flex items-center justify-between flex-wrap gap10">
                <div className="text-tiny">Showing 10 entries</div>
                <ul className="wg-pagination">
                    <li>
                        <Link to="#"><i className="icon-chevron-left"></i></Link>
                    </li>
                    <li>
                        <Link to="#">1</Link>
                    </li>
                    <li className="active">
                        <Link to="#">2</Link>
                    </li>
                    <li>
                        <Link to="#">3</Link>
                    </li>
                    <li>
                        <Link to="#"><i className="icon-chevron-right"></i></Link>
                    </li>
                </ul>
            </div>
        </>
    )
}

export default TableBottomSection
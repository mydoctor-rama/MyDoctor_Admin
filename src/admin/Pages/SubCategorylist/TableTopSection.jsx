import React from 'react';
import { Link } from 'react-router-dom';

function TableTopSection() {
    return (
        <>
            <div className="flex items-center justify-between gap10 flex-wrap">
                <div className="wg-filter flex-grow">
                    <div className="show">
                        <div className="text-tiny">Showing</div>
                        <div className="select">
                            <select className="">
                                <option>10</option>
                                <option>20</option>
                                <option>30</option>
                            </select>
                        </div>
                        <div className="text-tiny">entries</div>
                    </div>
                    <form className="form-search">
                        <fieldset className="name">
                            <input type="text" placeholder="Search here..." className="" name="name" tabindex="2" value="" aria-required="true" required="" />
                        </fieldset>
                        <div className="button-submit">
                            <button className="" type="submit"><i className="icon-search"></i></button>
                        </div>
                    </form>
                </div>
                <Link className="tf-button style-1 w208" to="new-category.html"><i className="icon-plus"></i>Add new</Link>
            </div>
            <div className="radio-buttons">
                <div className="item">
                    <input className="" type="radio" name="admin-language" id="admin-language1" checked="" />
                    <label className="" for="admin-language1"><span className="body-title-2">Icon</span></label>
                </div>
                <div className="item">
                    <input className="" type="radio" name="admin-language" id="admin-language2" />
                    <label className="" for="admin-language2"><span className="body-title-2">Cover Images</span></label>
                </div>
            </div>
        </>
    )
}

export default TableTopSection
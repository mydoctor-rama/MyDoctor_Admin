import React, { useEffect, useState } from 'react'
import DataTable from 'react-data-table-component';
import { Link } from 'react-router-dom';
import './allDataTable.css';


function AllDataTable() {
    const [isActive, setIsActive] = useState(true);

    const handleIsActiveCheckboxChange = (id) => {
        setIsActive(!isActive);
    };

    const handleEdit = () => {

    }


    const columns = [
        {
            name: "Category ID",
            selector: (row) => row.ID,
            sortable: true, 
        },
        {
            name: "Category Image",
            selector: (row) => <img height={24} width={24} src={row.Image} alt='category_img' />,
        },
        {
            name: "Category Name",
            selector: (row) => row.Name,
            sortable: true, 
        },
        {
            name: "Sub-category",
            selector: (row) => (
                (
                    <label className="switch">
                        <input type="checkbox" checked={isActive} onChange={()=>handleIsActiveCheckboxChange(row.ID)} />
                        <span className="slider round"></span>
                    </label>
                )
            )
        },
        {
            name: "Stores",
            selector: (row) => row.Stores,
        },
        {
            name: "Status",
            selector: (row) => (
                <>
                    <div className="body-title">Enable</div>

                    <label className="switch">
                        <input type="checkbox" checked={isActive} onChange={handleIsActiveCheckboxChange} />
                        <span className="slider round"></span>
                    </label>
                </>
            )
        },
        {
            name: "Created by",
            selector: (row) => row.Created,
            sortable: true, 
        },
        {
            name: "Created on",
            selector: (row) => row.CreatedOn,
            sortable: true, 
        },
        {
            name: "Edit",
            selector: (row) => (
                <div className="list-icon-function" onClick={() => handleEdit(row.ID)}>
                    <div className="item edit">
                        <i className="icon-edit-3"></i>
                    </div>
                </div>

            )
        },
    ];

    const [data, setData] = useState([]);
    const [search, SetSearch] = useState('');
    const [filter, setFilter] = useState([]);

    useEffect(() => {
    const getProduct = async () => {
        try {
            const req = await fetch("https://fakestoreapi.com/products");
            const res = await req.json();
            setData(res);
            setFilter(res);
            console.log(data);
        } catch (error) {
            console.log(error);
        }
    };
        getProduct();
    }, []);

    useEffect(() => {
        const result = data.filter((item) => {
            return item.Name.toLowerCase().match(search.toLocaleLowerCase());
        });
        setFilter(result);
    }, [search]);


    const tableHeaderstyle = {
        headCells: {
            style: {
                fontWeight: "bold",
                fontSize: "14px",
                backgroundColor: "#f7f7f7"
            },
        },
    }


    return (
        <>
            <div className="flex items-center justify-between gap10 flex-wrap">
                <div className="wg-filter flex-grow">
                    <form className="form-search">
                        <fieldset className="name">
                            <input type="text" placeholder="Search here..." value={search} onChange={(e) => SetSearch(e.target.value)} />
                        </fieldset>
                        <div className="button-submit">
                            <button type="submit"><i className="icon-search"></i></button>
                        </div>
                    </form>
                </div>
                <Link className="tf-button style-1 w208" to="/admin/category/add">
                    <i className="icon-plus"></i>Add new
                </Link>
            </div>
            <div className="wg-table table-all-category">
                <DataTable
                    customStyles={tableHeaderstyle}
                    columns={columns}
                    data={filter}
                    pagination
                    fixedHeader
                    selectableRowsHighlight
                    highlightOnHover
                    subHeader
                    subHeaderAlign='left'
                />
            </div>
        </>
    )
}

export default AllDataTable
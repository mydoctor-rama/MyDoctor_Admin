import React, { useState, useEffect } from 'react';
import './AddFillter.css'
import { AiOutlineClose } from "react-icons/ai";
import { config } from '../../../config';


function AddFilterForm() {
    const [keywordInput, setKeywordInput] = useState('');
    const [keywords, setKeywords] = useState([]);

    const getKeywords = async () =>{

        try {
            const response = await fetch(`${config.backEndBaseUrl}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            setKeywords(result.data); // Assuming response.data is the correct structure
            //console.log(result.data)

        } catch (error) {
            console.error('Error fetching categories:', error);
            // Handle error state or display error message
        }
    }

    useEffect(() => {
        getKeywords()
    }, []);

    const addKeyword = () => {
        if (keywordInput.trim() !== '') {
            setKeywords(prevKeywords => [...prevKeywords, keywordInput.trim()]);
            setKeywordInput('');
        }
    };

    const removeKeyword = (keywordToRemove) => {
        setKeywords(keywords.filter(keyword => keyword !== keywordToRemove));
    };
    return (
        <>
            <div class="wg-box wg-box-container">
                <form class="form-new-product form-style-1" >

                    <fieldset className="name">
                        <div className="body-title">Set Keywords:</div>
                        <div className="custom-select-container">
                            <div className="keyword-input-container">
                                <input type="text" placeholder="Enter keyword" value={keywordInput} onChange={(e) => setKeywordInput(e.target.value)} />
                                <button type="button" className="add-more-btn" onClick={addKeyword}> Add Keyword</button>
                            </div>
                            <div className="selected_categories">
                                {keywords.map((keyword, index) => (
                                    <div key={index} className='selectedCats'>
                                        <span>{keyword}</span>
                                        <AiOutlineClose className='icon' onClick={() => removeKeyword(keyword)} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </fieldset>
                </form>
            </div>
        </>
    )
}

export default AddFilterForm
import React, { useState, useEffect } from 'react';
import './EditableCell.css';

const EditableCell = ({ id, initialValue, onSave }) => {
    const [value, setValue] = useState(initialValue);
    const [isChanged, setIsChanged] = useState(false);

    useEffect(() => {
        setIsChanged(value !== initialValue);
    }, [value, initialValue]);

    const handleInputChange = (e) => {
        setValue(e.target.value);
    };

    const handleSave = () => {
        onSave(id, value);
        setIsChanged(false);
    };

    return (
        <div className="editable-cell">
            <input
                className="editable-input"
                type="number"
                value={value}
                onChange={handleInputChange}
            />
            {isChanged && (
                <button
                    className="editable-button"
                    onClick={handleSave}
                >
                    Save
                </button>
            )}
        </div>
    );
};

export default EditableCell;

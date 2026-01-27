import React from 'react';
import style from './DropDownListItem.style';

const DropDownListItem = ({ option, onClickedOption }) => {
    const handleClick = () => {
        onClickedOption(option);
    };

    return (
        <div>
            <li
                key={`id-${option}`}
                className="dropdown-option nunito-sans"
                value={option}
                onClick={handleClick}
            >
                {option}
            </li>
            <style jsx>{style}</style>
        </div>
    );
};

export default DropDownListItem;

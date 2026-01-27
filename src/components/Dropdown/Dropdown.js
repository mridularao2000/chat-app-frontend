import React from 'react';
import style from './Dropdown.style';
import DropDownListItem from './DropDownListItem';

const DropDown = ({
  id,
  dropdownOptions,
  inputValue,
  onDropDownOptionClicked,
}) => {
  const displayDropDown = inputValue !== '';
  return (
    <div className='dropdown-container' id={id}>
      <ul className="dropdown-components">
        {displayDropDown && (
          <div className="dropdown">
            {dropdownOptions.map((option) => (
              <DropDownListItem
                option={option}
                onClickedOption={onDropDownOptionClicked}
              />
            ))}
          </div>
        )}
      </ul>
      <style jsx>{style}</style>
    </div>
  );
};

export default DropDown;

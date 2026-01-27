import css from "styled-jsx/css"
const style = css.resolve`
.dropdown-components {
    padding: 0;
    margin: 0;
    list-style-type: none;
    border-radius: 4px;
  }
  .dropdown-container {
    background-color: #363636;
    max-height: 200px;
    overflow: scroll;
    position: absolute;
    width: -webkit-fill-available;
    right: 0;
    margin: 0 15px;
  }
  
  .dropdown {
    border: 1px solid #4f5255;
    border-radius: 4px;
    padding: 5px 0;
  }
`
export default style;

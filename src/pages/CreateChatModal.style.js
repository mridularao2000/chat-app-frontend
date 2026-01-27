import css from "styled-jsx/css"
const style = css`
.search-container {
    background-color: #313030;
    border-radius: 5px;
    padding: 20px;
    position: relative;
  }
  
  .input-box {
    position: relative;
  }
  .input {
    background: none;
    border: black;
    width: 100%;
    padding: 10px;
    color: #ffffff;
  }
  .input:focus {
    outline: none;
  }
  
  .heading {
    display: flex;
    justify-content: space-between;
    margin-bottom: 15px;
  }
  .title {
    color: #d3dce4;
    font-size: 20px;
  }
  .nunito-sans {
    font-family: 'Nunito Sans', serif;
    font-optical-sizing: auto;
    font-weight: 600;
    font-style: normal;
    font-variation-settings: 'wdth' 100, 'YTLC' 500;
  }
  .close-button {
    background: none;
    border: none;
    color: #9da2a7;
    font-size: large;
    cursor: pointer;
  }
  
  .display-names {
    border: 1px solid #4f5255;
    border-radius: 4px;
    outline: none;
    display: flex;
    margin: 5px;
    flex-wrap: wrap;
  }
  .display-names:focus-within {
    outline: 1px solid #1672c9;
    box-shadow: 0 0 6px #1672c9;
    border-radius: 4px;
    border: none;
  }
  
  .tag {
    border-radius: 7px;
    padding: 5px;
    color: #d3dce4;
    background-color: rgb(6, 45, 81, 0.3);
    margin: 2px;
    font-size: small;
    display: flex;
    align-items: center;
  }
  .cross-btn {
    background: none;
    border: none;
    color: #9da2a7;
    cursor: pointer;
    margin-left: 10px;
    padding: 0;
    font-size: 20px;
    display: flex;
    align-items: center;
  }
`

export default style
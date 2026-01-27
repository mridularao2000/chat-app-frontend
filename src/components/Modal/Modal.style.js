import css from 'styled-jsx/css';

const modalStyles = (themeUtils) => {
  return css.resolve`
    .modal-wrapper {
      padding: 0 0 16px;
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background-color: ${themeUtils.color('bg', 'shade1')};
      z-index: ${themeUtils.getIndex('modal')};
      @mixin mediumAndAbove {
        transform: translate(50%, 0%);
        width: 360px;
        box-sizing: border-box;
        bottom: auto;
        top: 20%;
      }
      @mixin largeAndAbove {
        transform: translate(-50%, -50%);
        right: auto;
        top: 50%;
        left: 50%;
      }
    }
    .modal-backdrop {
      position: fixed;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      opacity: 0.6;
      background-color: ${themeUtils.color('bg', 'shade4')};
      z-index: ${themeUtils.getIndex('backdrop')};
    }
    .title {
      text-align: left;
      margin: 33px 16px 26px;
      font-size: ${themeUtils.fontSize('normal')};
    }
    .subTitle {
      text-align: left;
      line-height: 1.4;
    }
  `;
};
const buttonStyles = (themeUtils) => {
  return css.resolve`
    .btn {
      font-size: ${themeUtils.fontSize('small')};
      color: ${themeUtils.color('fonts', 'shade3')};
      position: absolute;
      top: 10.5px;
      right: 8.5px;
    }
  `;
};
export { modalStyles, buttonStyles };

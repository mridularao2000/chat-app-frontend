import React from 'react';
import PropTypes from 'prop-types';
import { modalStyles, buttonStyles } from './Modal.style.js';
import { useModalContext } from '@/pages/context/ModalContext.js';

const ModalComponent = ({
  title,
  subTitle,
  children,
  themeUtils,
  noBackdrop,
  customModalStyles,
}) => {
  const { closeModal } = useModalContext();
  const { styles, className } = modalStyles(themeUtils);

  const { styles: customStyle, className: customClassName } = customModalStyles;
  const backdrop = `${noBackdrop ? '' : 'modal-backdrop'}`;
  return (
    <aside>
      <section className={`${className} ${customClassName} modal modal-wrapper `}>
        <button
          id="close"
          onClick={closeModal}
          customBtnStyles={buttonStyles(themeUtils)}
        >
          {/* <MultiPathIcon iconClass="icon-close" />  close-icon*/} 
        </button>
        {title && <h3 className={`title ${className} ${customClassName}`}>{title}</h3>}
        {subTitle && <p className={`subTitle ${className}`}>{subTitle}</p>}
        {children}
      </section>
      <div className={`${className} ${backdrop}`} />
      {styles}
      {customStyle}
    </aside>
  );
};

ModalComponent.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.string,
  children: PropTypes.node.isRequired,
  noBackdrop: PropTypes.bool,
  customModalStyles: PropTypes.object,
  ...themePropsTypes,
};

ModalComponent.defaultProps = {
  title: '',
  subTitle: '',
  noBackdrop: false,
  customModalStyles: {},
};

const Modal = withTheme(ModalComponent);

export { Modal };

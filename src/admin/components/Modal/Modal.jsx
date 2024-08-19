import React from 'react';
import './Modal.css';

const Modal = ({ isOpen, setIsOpen, onClose, children }) => {


	if (!isOpen) return null;

	return (
		<div className="my-modal-overlay" onClick={() => setIsOpen(false)}>
			<div className="my-modal-content" onClick={(e) => e.stopPropagation()}>
				<button className="my-modal-close-button"  >
					<spn className="btn-danger" onClick={() => setIsOpen(false)}>&times;</spn>
				</button>
				{children}
			</div>
		</div>
	);
};

export default Modal;
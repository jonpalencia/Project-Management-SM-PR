import { forwardRef, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

const Modal = forwardRef(function ({ children, btnText }, ref) {
  const dialog = useRef();
  useImperativeHandle(ref, function () {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  return createPortal(
    <dialog
      className="backdrop:bg-stone-900/80 px-8 py-4 rounded-md bg-stone-300 text-stone-900"
      ref={dialog}
    >
      {children}
      <form className="text-center" method="dialog">
        <button className="bg-stone-600 px-5 py-2 mt-3 text-lg text-stone-300 rounded-md hover:text-stone-100 hover:bg-stone-800">
          {btnText}
        </button>
      </form>
    </dialog>,
    document.getElementById('modal-root'),
  );
});

export default Modal;

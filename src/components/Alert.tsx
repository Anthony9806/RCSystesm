import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  onClose?: () => void;
}

const Alert = ({ children, onClose }: Props) => {
  return children === "" ? null : (
    <div className="alert alert-primary alert-dismissible">
      <p>{children}</p>
      <button
        type="button"
        className="btn-close"
        data-bs-dismiss="alert"
        onClick={onClose}
      ></button>
    </div>
  );
};

export default Alert;

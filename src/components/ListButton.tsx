interface Props {
  click: number;
  setClick: (value: number) => void;
}

const ListButton = ({ click, setClick }: Props) => {
  return (
    <button
      type="button"
      className="btn btn-text btn-info"
      onClick={() => setClick(click === 2 ? 0 : click + 1 )}
    >
      Click
    </button>
  );
};

export default ListButton;

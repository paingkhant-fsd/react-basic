const TabButton = ({ children, ...props }) => (
  <>
    {children}
    <button {...props}>Submit</button>
  </>
);

export default TabButton;

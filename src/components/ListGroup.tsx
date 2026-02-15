import { Fragment } from "react";
import { MouseEvent } from "react";

function ListGroup() {
  let items = ["Paris", "Tokyo", "New yourk", "Zurich"];
  //items = [];
  // if (items.length === 0)
  // return <p>No item found</p>
  /** const getMassage = () => {
    return items.length === 0 ? <p>no item found</p> : null;
    //return items.length === 0 && <p>no item found</p>
  };*/

const handleClick = (event: MouseEvent) => console.log(event); 

  return (
    <Fragment>
      <ul className="list-group">
        {/* {getMassage()}        */}
        {items.map((item) => (
          <li
            className="list-group-item"
            key={item}
            onClick={handleClick}
          >
            {item}
          </li>
        ))}
        {items.length === 0 && <p>no item FOUND</p>}
      </ul>
      <h1>List</h1>
      <ul className="list-group">
        <li className="list-group-item">An item</li>
        <li className="list-group-item">A second item</li>
        <li className="list-group-item">A third item</li>
        <li className="list-group-item">A fourth item</li>
        <li className="list-group-item">And a fifth one</li>
      </ul>
    </Fragment>
  );
}
export default ListGroup;

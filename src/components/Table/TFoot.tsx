import React from "react";

const TFoot = ({total}:{total:number}) => {
  return (
    <tfoot>
      <tr>
        <td colSpan={100}>Total: {total}</td>
      </tr>
    </tfoot>
  );
};

export default TFoot;

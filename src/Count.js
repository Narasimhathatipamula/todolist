import React from 'react'

function Count({itemList}) {
  return (
    <div style={{borderBottomStyle: "groove", direction: "rtl"}}>
      <p style={{fontSize: "20px"}}>
      Pedding ItemList: {itemList}
      </p>
    </div>
  )
}

export default Count
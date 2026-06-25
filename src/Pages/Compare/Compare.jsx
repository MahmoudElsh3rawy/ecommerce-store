// import React from 'react';

// const Compare = ({ comparedProducts }) => {
//   // Define the columns and rows
//   const columns = [
//     'Product',
//     'Name',
//     'Price',
//     'Add to Cart',
//     'Description',
//     'Sku',
//     'Weight',
//     'Dimensions',
//     'Colors',
//     'Empty',
//   ];

//   return (
//     <div>
//       <h1>Compare Products</h1>
//       <table>
//         <thead>
//           <tr>
//             {columns.map((column, index) => (
//               <th key={index}>{column}</th>
//             ))}
//           </tr>
//         </thead>
//         <tbody>
//           {comparedProducts.map((product, productIndex) => (
//             <tr key={productIndex}>
//               <td>{productIndex + 1}</td>
//               {columns.slice(1).map((column, columnIndex) => (
//                 <td key={columnIndex}>
//                   {column === 'Add to Cart' ? (
//                     <button /* onClick={() => Add to cart logic }*/>Add to Cart</button>
//                   ) : (
//                     product[column.toLowerCase()] // Assuming the data keys match the column names
//                   )}
//                 </td>
//               ))}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Compare;
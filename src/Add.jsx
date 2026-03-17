// import React, { useRef, useState } from 'react'

// function Add() {

//     // refs to read input value
//     const num1Ref = useRef();
//     const num2Ref = useRef();
//     const resultRef = useRef();


//     const [result, setResult] = useState(null);
//     let addLogics = (e) => {
//         e.preventDefault();

//  //Read the input :: by deafult string formate
//     let num1 = num1Ref.current.value;
//     let num2 = num2Ref.current.value;

//     // converting string to int formate
//     let n1 = parseInt(num1);
//     let n2 = parseInt(num2);

// // calculate sum
// const sum = n1 + n2;

// // set the result
// // setResult(sum);

// //set the result to textbox
// resultRef.current.value = sum;


// // reset the fields
//   num1Ref.current.value = "";
//   num2Ref.current.value = "";
// };

//   return (
//     <>
//       <form onSubmit={addLogics}>
//         <input type='number' ref={num1Ref} placeholder='Enter first number'/><br /><br />
//         <input type='number' ref={num2Ref} placeholder='Enter second number'/><br /> <br />
//         <button type='submit'> Add </button>  <br /> <br />

//        {/* print the result */}
//         <input type='number' ref={resultRef} />
//       </form>

//       {/* to print the result */}
//      {/* {result !== null && (
//       <p>
//         Result: <strong>{result}</strong>
//       </p>
//     )} */}

//     </>
//   )
// }
// export default Add;





//  square of a number using usememo() hooks
import React, { useMemo, useState } from 'react'

function Add() {
  const [number, setNumber] = useState(0);
  const [count, setCount] = useState(0);

  const square = useMemo(() => {
    console.log('Calculating square...');
    return number * number;
  }, [number]);



  return (
    <>
      <h2> Square: {square} </h2>
      <input type='number' value={number} onChange={(e) => setNumber(parseInt(e.target.value))} />
      <button onClick={() => setCount(count + 1)}>
        Re-render ({count})
      </button>
    </>
  )
}
export default  Add;
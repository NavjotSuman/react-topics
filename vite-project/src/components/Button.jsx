// export const Button = (props) => {
//   // props -> empty {}
//   // props = {value: 'Read More'}

//   console.log(props);
//   return (
//     <div
//       style={{ backgroundColor: props.bgColor, color: props.textColor }}
//     >{`${props.value}`}</div>
//   );
// };



export const Button = ({value, bgColor, textColor}) => {
  // props -> empty {}
  // props = {value: 'Read More'}
//   prop.value

//   console.log(props);

// props -> Prop Drilling
  return (
    <div
      style={{ backgroundColor: bgColor, color: textColor }}
    >{value}</div>
  );
};

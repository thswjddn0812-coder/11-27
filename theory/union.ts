const a2: string | number = 1;
const a3: number | boolean = true;

// const lunchBox:{main:string; subs:string[]; dessert: null|string }[]=[]

// | union
// & intersection type

// const a4:string & number= never 저어어얼대 안됨

// const a4:unknown;

const a5: { name: string } & { age: number } & { isMale: boolean } = {
  name: "손정우",
  age: 30,
  isMale: false,
};

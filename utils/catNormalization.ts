const catNormalization = (val: string) => {
  if (val) {
    return val.toLowerCase().split(' ').join('-');
  }
};

export default catNormalization;

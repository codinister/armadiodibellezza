class CapitalizeFirstChar {
  private name: string;
  constructor(value: string) {
    this.name = this.normalize(value);
  }

  normalize(name: string) {
    return name
      .toLowerCase()
      .split(' ')
      .map((word) =>
        word
          .split('-')
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join('-'),
      )
      .join(' ');
  }

  getName() {
    return this.name;
  }

  setName(value: string) {
    this.name = this.normalize(value);
  }

  isString() {
    return this.name;
  }

  equals(value: string) {
    return this.name === value;
  }
}

export default CapitalizeFirstChar;

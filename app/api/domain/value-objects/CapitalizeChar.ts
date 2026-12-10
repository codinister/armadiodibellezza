class CapitalizeChar {
  
  private name: string;
  constructor(value: string) {
    this.name = this.normalize(value);
  }

  normalize(name: string) {
    return name.toUpperCase();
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

export default CapitalizeChar

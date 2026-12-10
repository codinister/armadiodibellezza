class Dates {
  private date: string;
  constructor(date: string) {
    this.date = this.normalize(date);
  }

  normalize(value: string) {
    const valid = value || '';
    const date = new Date(valid);
    return date.getFullYear() + '-' + date.getMonth() + '-' + date.getDate();
  }

  getDate() {
    return this.date;
  }

  setDate(date: string) {
    this.date = this.normalize(date);
  }

  toString() {
    return this.date;
  }

  equals(date: string) {
    return this.date === this.normalize(date);
  }
}

export default Dates;

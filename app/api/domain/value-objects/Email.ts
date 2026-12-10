class Email {
  private email: string;

  constructor(email: string) {
    const valid = this.isValid(this.normalize(email));
    this.email = valid ? this.normalize(email) : '';
  }

  normalize(email: string) {
    return email.replace(/\s/g, '').toLowerCase();
  }

  isValid(email: string) {
    const regex = /^.+@\w+\..+$/;
    return regex.test(this.normalize(email));
  }

  equals(email: string) {
    return this.email === email;
  }

  toString() {
    return this.email;
  }
  getEmail() {
    return this.email;
  }
}

export default Email;

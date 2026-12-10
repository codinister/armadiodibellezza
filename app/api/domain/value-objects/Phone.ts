class Phone {
  private phone: string;

  constructor(phone: string) {
    this.phone = this.isValid(phone);
  }

  isValid(phone: string) {
    const cleanPhoneNumber = phone.replace(/\s/g, '').replace(/\D/g, '');

    const firstChar = cleanPhoneNumber.startsWith('233');
    const secondChar = cleanPhoneNumber.startsWith('00233');

    const sliceNumber = '0' + cleanPhoneNumber.slice(-9);

    const check = cleanPhoneNumber.length > 10;

    if (check) {
      if (firstChar || secondChar) {
        return sliceNumber;
      } else if (phone.startsWith('00') || phone.startsWith('+')) {
        return cleanPhoneNumber;
      }
      return sliceNumber;
    } else if (cleanPhoneNumber.length === 10) {
      return sliceNumber;
    }
    return '';
  }

  equals(phone: string) {
    return this.phone === phone;
  }

  toString() {
    return this.phone;
  }

  getPhone() {
    return this.phone;
  }
  setPhone(phone: string) {
    this.phone = this.isValid(phone);
  }
}

export default Phone;

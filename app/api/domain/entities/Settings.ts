import type { settingTypes } from '../../types/settingTypes';

class Settings {
  private readonly sett_id: string;
  private title: string;
  private location: string;
  private phone1: string;
  private phone2: string;
  private email: string;
  private facebook: string;
  private instagram: string;
  private twitter: string;
  private logo: string;
  private whatsapp: string;
  constructor(val: settingTypes) {
    this.sett_id = val.sett_id;
    this.title = val.title;
    this.location = val.location;
    this.phone1 = val.phone1;
    this.phone2 = val.phone2;
    this.email = val.email;
    this.facebook = val.facebook;
    this.instagram = val.instagram;
    this.twitter = val.twitter;
    this.logo = val.logo;
    this.whatsapp = val.whatsapp;
  }

  getTitle() {
    return this.title;
  }
  getLocation() {
    return this.location;
  }
  getPhoneOne() {
    return this.phone1;
  }

  getPhoneTwo() {
    return this.phone2;
  }

  getEmail() {
    return this.email;
  }

  getFacebook() {
    return this.facebook;
  }
  getInstagram() {
    return this.instagram;
  }
  getTwitter() {
    return this.twitter;
  }
  getLogo() {
    return this.logo;
  }
  getWhatsapp() {
    return this.whatsapp;
  }
}

export default Settings;

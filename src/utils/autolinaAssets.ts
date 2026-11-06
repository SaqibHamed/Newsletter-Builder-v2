/**
 * autolina Marken-Assets, Badges, Dimensionen und E-Mail-Marketing System-Tags
 * 
 * Beinhaltet:
 * - Offizielles autolina Logo (ActiveCampaign CDN & CodePNG, Seitenverhältnis 4.253 : 1)
 * - Offizieller Apple App Store Badge (ActiveCampaign CDN & CodePNG, Seitenverhältnis 3.253 : 1)
 * - Offizieller Google Play Store Badge (ActiveCampaign CDN & CodePNG, Seitenverhältnis 3.253 : 1)
 * - Exakte Outlook-Word-kompatible Dimensionen & DPI-Skalierungsregeln
 * - Vollständige System-Tags gemäss CRM/ActiveCampaign Spezifikation (7 Kategorien, 39 System-Tags)
 */

import {
  AUTOLINA_LOGO_CODE_PNG,
  APP_STORE_BADGE_CODE_PNG,
  GOOGLE_PLAY_BADGE_CODE_PNG,
} from './autolinaBase64Assets';

export {
  AUTOLINA_LOGO_CODE_PNG,
  APP_STORE_BADGE_CODE_PNG,
  GOOGLE_PLAY_BADGE_CODE_PNG,
};

export const AUTOLINA_COLORS = {
  blue: '#1B3C71',
  teal: '#2AAAB6',
  buttonNavy: '#2E3E6C',
  urlColor: '#2E3E6C',
  navyNotice: '#1B4B97',
  black: '#000000',
  logoBlack: '#101010',
  white: '#FFFFFF',
  pageBg: '#F6F6F8',
  divider: '#E5E5E8',
  googleBlue: '#4285F4',
  googleRed: '#EA4335',
  googleYellow: '#FBBC04',
  googleGreen: '#34A853',
};

// ============================================================================
// 1. OFFIZIELLE SYSTEM-TAGS (ActiveCampaign / CRM Standard)
// ============================================================================

export interface SystemTagDefinition {
  category: string;
  field: string;
  type: string;
  tag: string; // IT-Standard mit eckigen Klammern (z. B. [data.car.price])
  activeHostedTag: string; // Offizieller ActiveCampaign / Active Hosted Tag (z. B. %CAR_PRICE%)
  legacyTag?: string; // Rückwärtskompatibilität
  aliases?: string[]; // Zusätzliche Alias-Schreibweisen
  label: string;
  description: string;
  example: string;
  isDefined: boolean; // true = Im Backend definiert, false = "Not defined" (ROT)
  dbName?: string;
  parameter?: string;
  statusNote?: string;
}

export const SYSTEM_TAG_CATEGORIES = [
  'Kontaktdaten',
  'Fahrzeugdaten',
  'Inserate & Pakete',
  'Händlerdaten',
  'Anfragen & Support',
  'Account & Registrierung',
  'Allgemeine Daten',
  'Nicht definiert',
] as const;

export const SYSTEM_TAGS_LIST: SystemTagDefinition[] = [
  // ==========================================
  // 1. Kontaktdaten
  // ==========================================
  {
    category: 'Kontaktdaten',
    field: 'Salutation (Anrede)',
    type: 'Texteingabe',
    tag: '[data.recipient_title]',
    activeHostedTag: '%CONTACT_SALUTATION%',
    legacyTag: '%SALUTATION%',
    aliases: ['data.recipient_title', 'data.title'],
    label: 'Salutation (Anrede)',
    description: 'Anrede der Kontaktperson (Herr / Frau)',
    example: 'Herr',
    isDefined: true,
    dbName: "SELECT member.title FROM `member` where member.id = {id}",
    parameter: 'data.recipient_title; data.title',
  },
  {
    category: 'Kontaktdaten',
    field: 'First Name (Vorname)',
    type: 'Texteingabe',
    tag: '[data.first_name]',
    activeHostedTag: '%CONTACT_FIRST_NAME%',
    legacyTag: '%FIRSTNAME%',
    aliases: ['data.first_name'],
    label: 'First Name (Vorname)',
    description: 'Vorname der Kontaktperson',
    example: 'Max',
    isDefined: true,
    dbName: "SELECT member.first_name FROM `member` where member.id = {id}",
    parameter: 'data.first_name',
  },
  {
    category: 'Kontaktdaten',
    field: 'Last Name (Nachname)',
    type: 'Texteingabe',
    tag: '[data.recipient_name]',
    activeHostedTag: '%CONTACT_LAST_NAME%',
    legacyTag: '%LASTNAME%',
    aliases: ['data.recipient_name', 'data.last_name'],
    label: 'Last Name (Nachname)',
    description: 'Nachname der Kontaktperson',
    example: 'Muster',
    isDefined: true,
    dbName: "SELECT member.last_name FROM `member` where member.id = {id}",
    parameter: 'data.recipient_name; data.last_name',
  },
  {
    category: 'Kontaktdaten',
    field: 'Phone Number (Telefon)',
    type: 'Texteingabe',
    tag: '[data.phone]',
    activeHostedTag: '%CONTACT_PHONE%',
    legacyTag: '%PHONE%',
    aliases: ['data.phone'],
    label: 'Phone Number (Telefon)',
    description: 'Telefon- / Mobilnummer der Kontaktperson',
    example: '+41 44 123 45 67',
    isDefined: true,
    dbName: "SELECT member.phone_1 FROM `member` where member.id = {id}",
    parameter: 'data.phone',
  },
  {
    category: 'Kontaktdaten',
    field: 'Email (E-Mail)',
    type: 'Texteingabe',
    tag: '[data.email]',
    activeHostedTag: '%CONTACT_EMAIL%',
    legacyTag: '%EMAIL%',
    aliases: ['data.email', 'data.from_email', 'data.recipient_email'],
    label: 'Email (E-Mail)',
    description: 'E-Mail-Adresse der Kontaktperson',
    example: 'max.muster@autolina.ch',
    isDefined: true,
    dbName: "SELECT member.email FROM `member` where member.id = {id}",
    parameter: 'data.email; data.from_email; data.recipient_email',
  },
  {
    category: 'Kontaktdaten',
    field: 'First Name Private Seller',
    type: 'Texteingabe',
    tag: '[data.first_name]',
    activeHostedTag: '%SELLER_FIRST_NAME%',
    legacyTag: '%FIRSTNAME_PRIVATE_SELLER%',
    aliases: ['data.first_name'],
    label: 'Vorname Privatverkäufer',
    description: 'Vorname des privaten Inserenten',
    example: 'Thomas',
    isDefined: true,
    dbName: "SELECT member.first_name FROM `member` where member.id = {id}",
    parameter: 'data.first_name',
  },
  {
    category: 'Kontaktdaten',
    field: 'Last Name Private Seller',
    type: 'Texteingabe',
    tag: '[data.last_name]',
    activeHostedTag: '%SELLER_LAST_NAME%',
    legacyTag: '%NACHNAME_PRIVATE_SELLER%',
    aliases: ['data.last_name'],
    label: 'Nachname Privatverkäufer',
    description: 'Nachname des privaten Inserenten',
    example: 'Brunner',
    isDefined: true,
    dbName: "SELECT member.last_name FROM `member` where member.id = {id}",
    parameter: 'data.last_name',
  },

  // ==========================================
  // 2. Fahrzeugdaten
  // ==========================================
  {
    category: 'Fahrzeugdaten',
    field: 'Listing ID',
    type: 'Texteingabe',
    tag: '[data.car.id]',
    activeHostedTag: '%CAR_ID%',
    legacyTag: '%LISTING_ID%',
    aliases: ['data.car.id', 'data.car_id'],
    label: 'Listing ID',
    description: 'Eindeutige Fahrzeug-ID',
    example: '984210',
    isDefined: true,
    dbName: "SELECT car.id FROM `car` WHERE `id` = {id}",
    parameter: 'data.car.id; data.car_id',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'Make (Marke)',
    type: 'Texteingabe',
    tag: '[data.make]',
    activeHostedTag: '%CAR_MAKE%',
    legacyTag: '%MAKE%',
    aliases: ['data.make'],
    label: 'Make (Marke)',
    description: 'Fahrzeug-Hersteller / Marke',
    example: 'Mercedes-Benz',
    isDefined: true,
    dbName: "SELECT make.make_name FROM `car` inner join make on car.make_id = make.id where car.id = {id}",
    parameter: 'data.make; data.car.make_model',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'Model (Modell)',
    type: 'Texteingabe',
    tag: '[data.model]',
    activeHostedTag: '%CAR_MODEL%',
    legacyTag: '%MODEL%',
    aliases: ['data.model'],
    label: 'Model (Modell)',
    description: 'Fahrzeug-Modellreihe',
    example: 'AMG GT 63 S E',
    isDefined: true,
    dbName: "SELECT model.model_name FROM `car` inner join model on car.model_id = model.id where car.id = {id}",
    parameter: 'data.model; data.car.make_model',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'Price (Preis)',
    type: 'Texteingabe',
    tag: '[data.car.price]',
    activeHostedTag: '%CAR_PRICE%',
    legacyTag: '%PRICE%',
    aliases: ['data.car.price', 'data.car_price'],
    label: 'Price (Preis)',
    description: 'Verkaufspreis in CHF',
    example: "CHF 72'500",
    isDefined: true,
    dbName: "SELECT car.price FROM `car` WHERE `id` = {id}",
    parameter: 'data.car.price; data.car_price',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'First Registration',
    type: 'Datum',
    tag: '[data.car.first_reg_date]',
    activeHostedTag: '%CAR_FIRST_REG_DATE%',
    legacyTag: '%FIRST_REGISTRATION%',
    aliases: ['data.car.first_reg_date', 'data.first_registration_date'],
    label: 'First Registration (Inverkehrssetzung)',
    description: 'Erste Inverkehrssetzung / Jahrgang',
    example: '06.2024',
    isDefined: true,
    dbName: "SELECT car.first_reg_date FROM `car` WHERE `id` = {id}",
    parameter: 'data.car.first_reg_date',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'Mileage (Kilometerstand)',
    type: 'Texteingabe',
    tag: '[data.car.mileage]',
    activeHostedTag: '%CAR_MILEAGE%',
    legacyTag: '%MILEAGE%',
    aliases: ['data.car.mileage'],
    label: 'Mileage (Kilometerstand)',
    description: 'Gefahrene Kilometer',
    example: "42'500 km",
    isDefined: true,
    dbName: "SELECT car.mileage FROM `car` WHERE `id` = {id}",
    parameter: 'data.car.mileage',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'Power HP (Leistung)',
    type: 'Texteingabe',
    tag: '[data.car.hourse_power]',
    activeHostedTag: '%CAR_HOURSE_POWER%',
    legacyTag: '%POWER_HP%',
    aliases: ['data.car.hourse_power', 'data.hourse_power', 'data.car.power_hp'],
    label: 'Power HP (Leistung)',
    description: 'Motorleistung in PS (API-Feld hourse_power, Wert in PS nicht kW)',
    example: '150 PS',
    isDefined: true,
    dbName: "car.hourse_power",
    parameter: 'data.car.hourse_power (spelled hourse_power in API, PS not kW); data.car_detail.kilowatt_power (kW)',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'Fuel Type (Treibstoff)',
    type: 'Texteingabe',
    tag: '[data.car.fuel_type_translated]',
    activeHostedTag: '%CAR_FUEL_TYPE%',
    legacyTag: '%FUEL_TYPE%',
    aliases: ['data.car.fuel_type_translated', 'data.fuel_type_translated', 'data.car.fuel_type'],
    label: 'Fuel Type (Treibstoff)',
    description: 'Treibstoffart als lokalisierte Bezeichnung (z.B. Benzin, Diesel, Hybrid)',
    example: 'Benzin',
    isDefined: true,
    dbName: "car.fuel_type_translated",
    parameter: 'data.car.fuel_type_translated (label in request language); data.car.fuel_type (object)',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'Drivetrain (Antrieb)',
    type: 'Texteingabe',
    tag: '[data.car.drive_train_translated]',
    activeHostedTag: '%CAR_DRIVE_TRAIN%',
    legacyTag: '%DRIVETRAIN%',
    aliases: ['data.car.drive_train_translated', 'data.drive_train_translated', 'data.car.drivetrain'],
    label: 'Drivetrain (Antrieb)',
    description: 'Antriebsart als lokalisierte Bezeichnung (z.B. Allrad, Vorderradantrieb)',
    example: 'Allrad',
    isDefined: true,
    dbName: "car.drive_train_translated",
    parameter: 'data.car.drive_train_translated (label); data.car.drive_train (object)',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'Transmission (Getriebe)',
    type: 'Texteingabe',
    tag: '[data.car.transmission_type_translated]',
    activeHostedTag: '%CAR_TRANSMISSION%',
    legacyTag: '%TRANSMISSION%',
    aliases: ['data.car.transmission_type_translated', 'data.transmission_type_translated', 'data.car.transmission'],
    label: 'Transmission (Getriebe)',
    description: 'Getriebeart als lokalisierte Bezeichnung (z.B. Automat, Handschaltung)',
    example: 'Automat',
    isDefined: true,
    dbName: "car.transmission_type_translated",
    parameter: 'data.car.transmission_type_translated (label); data.car.transmission_type (object)',
  },
  {
    category: 'Fahrzeugdaten',
    field: 'Image of Listing',
    type: 'Texteingabe',
    tag: '[data.car.image_url]',
    activeHostedTag: '%CAR_IMAGE_URL%',
    legacyTag: '%IMAGE_OF_LISTING%',
    aliases: ['data.car.image_url'],
    label: 'Image of Listing (Inserate-Bild)',
    description: 'Offizielles Fahrzeugbild aus dem Inserat',
    example: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
    isDefined: true,
    dbName: 'car.image',
    parameter: 'data.car.image_url',
  },

  // ==========================================
  // 3. Inserate & Pakete
  // ==========================================
  {
    category: 'Inserate & Pakete',
    field: 'Link to Vehicle',
    type: 'Texteingabe',
    tag: '[data.car.car_url]',
    activeHostedTag: '%CAR_URL%',
    legacyTag: '%LINK_TO_VEHICLE%',
    aliases: ['data.car.car_url', 'data.listing_url', 'data.car_url'],
    label: 'Link to Vehicle (Inserate-URL)',
    description: 'Direktlink zum Fahrzeug auf autolina.ch',
    example: 'https://www.autolina.ch/auto/mercedes-benz-amg-gt/984210',
    isDefined: true,
    dbName: "SELECT concat('https://www.autolina.ch/auto/',make.slug,'-',model.slug,'/',car.id) ...",
    parameter: 'data.car.car_url; data.listing_url',
  },
  {
    category: 'Inserate & Pakete',
    field: 'Listing Package',
    type: 'Texteingabe',
    tag: '[data.package_name]',
    activeHostedTag: '%PACKAGE_NAME%',
    legacyTag: '%LISTING_PACKAGE%',
    aliases: ['data.package_name'],
    label: 'Listing Package (Inserate-Paket)',
    description: 'Gebuchtes Inserate- oder Abo-Paket',
    example: 'Premium Top-Listing',
    isDefined: true,
    dbName: "select ads_package.package_name from car_ads_package ...",
    parameter: 'data.package_name',
  },
  {
    category: 'Inserate & Pakete',
    field: 'Date of Listing',
    type: 'Datum',
    tag: '[data.car.ad_start_date]',
    activeHostedTag: '%CAR_AD_START_DATE%',
    legacyTag: '%DATE_OF_LISTING%',
    aliases: ['data.car.ad_start_date', 'data.ad_start_date', 'data.date_of_listing'],
    label: 'Date of Listing (Aufschaltdatum)',
    description: 'Datum der Veröffentlichung des Inserats',
    example: '2025-01-01',
    isDefined: true,
    dbName: "car.ad_start_date",
    parameter: 'data.car.ad_start_date; data.ad_start_date',
  },
  {
    category: 'Inserate & Pakete',
    field: 'Amount Paid for Listing',
    type: 'Texteingabe',
    tag: '[data.package_price]',
    activeHostedTag: '%PACKAGE_PRICE%',
    legacyTag: '%AMOUNT_PAID_FOR_LISTING%',
    aliases: ['data.package_price'],
    label: 'Amount Paid for Listing (Bezahlter Betrag)',
    description: 'Bezahlter Betrag nach Rabatt / Promotionen',
    example: 'CHF 89.00',
    isDefined: true,
    dbName: "SELECT ads_package.total_price - promo_code.value ...",
    parameter: 'data.package_price',
  },
  {
    category: 'Inserate & Pakete',
    field: 'Expiration Date of Listing',
    type: 'Datum',
    tag: '[data.package_end_date]',
    activeHostedTag: '%PACKAGE_END_DATE%',
    legacyTag: '%EXPIRATION_DATE_OF_LISTING%',
    aliases: ['data.package_end_date', 'data.car_ad_end_date', 'data.end_date'],
    label: 'Expiration Date of Listing (Ablaufdatum)',
    description: 'Ablaufdatum der Inserate-Laufzeit',
    example: '31.10.2026',
    isDefined: true,
    dbName: "select car_ads_package.package_end_date from car_ads_package ...",
    parameter: 'data.package_end_date',
  },
  {
    category: 'Inserate & Pakete',
    field: 'Resume URL Wizard',
    type: 'Texteingabe',
    tag: '[data.last_step_url]',
    activeHostedTag: '%LAST_STEP_URL%',
    legacyTag: '%LAST_STEP_URL%',
    aliases: ['data.last_step_url'],
    label: 'Resume URL Wizard (Assistent fortsetzen)',
    description: 'Wiederaufnahme-URL des Inserate-Assistenten (Wizard-Resume-URL)',
    example: 'https://member.autolina.ch/wizard/resume',
    isDefined: true,
    dbName: 'last_step_url',
    parameter: 'data.last_step_url (resume URL of listing wizard)',
  },
  {
    category: 'Inserate & Pakete',
    field: 'Link for Renewal',
    type: 'Texteingabe',
    tag: '[data.renew_url]',
    activeHostedTag: '%RENEW_URL%',
    legacyTag: '%RENEW_URL%',
    aliases: ['data.renew_url'],
    label: 'Link for Renewal (Verlängerungs-Link)',
    description: 'Direktlink zur Inserate-Verlängerung',
    example: 'https://member.autolina.ch/renew?id=984210',
    isDefined: true,
    dbName: '-',
    parameter: 'data.renew_url',
  },

  // ==========================================
  // 4. Händlerdaten
  // ==========================================
  {
    category: 'Händlerdaten',
    field: 'Salutation Dealer',
    type: 'Texteingabe',
    tag: '[data.recipient_dealer.title]',
    activeHostedTag: '%DEALER_SALUTATION%',
    legacyTag: '%SALUTATION_DEALERSHIP_REPRESENTATIVE%',
    aliases: ['data.recipient_dealer.title', 'data.title'],
    label: 'Salutation Dealer (Händler-Anrede)',
    description: 'Anrede des Händleransprechpartners (Herr / Frau)',
    example: 'Herr',
    isDefined: true,
    dbName: "SELECT member.title FROM `member` where member.id = {id}",
    parameter: 'data.recipient_dealer.title; data.title',
  },
  {
    category: 'Händlerdaten',
    field: 'First Name Dealership Representative',
    type: 'Texteingabe',
    tag: '[data.member.first_name]',
    activeHostedTag: '%DEALER_FIRST_NAME%',
    legacyTag: '%FIRST_NAME_DEALERSHIP_REPRESENTATIVE%',
    aliases: ['data.member.first_name', 'data.first_name_dealer', 'data.recipient_dealer.first_name'],
    label: 'First Name Dealership Representative',
    description: 'Vorname des Händleransprechpartners (aus member.first_name)',
    example: 'Anna',
    isDefined: true,
    dbName: "member.first_name",
    parameter: 'data.member.first_name; data.recipient_dealer.first_name',
  },
  {
    category: 'Händlerdaten',
    field: 'Last Name Dealership Representative',
    type: 'Texteingabe',
    tag: '[data.last_name]',
    activeHostedTag: '%DEALER_LAST_NAME%',
    legacyTag: '%LAST_NAME_DEALERSHIP_REPRESENTATIVE%',
    aliases: ['data.last_name'],
    label: 'Last Name Dealership Representative',
    description: 'Nachname des Händleransprechpartners',
    example: 'Keller',
    isDefined: true,
    dbName: "SELECT member.last_name FROM `member` where member.id = {id}",
    parameter: 'data.last_name',
  },
  {
    category: 'Händlerdaten',
    field: 'Dealership Name',
    type: 'Texteingabe',
    tag: '[data.recipient_dealer.company_name]',
    activeHostedTag: '%DEALER_COMPANY_NAME%',
    legacyTag: '%DEALERSHIP_NAME%',
    aliases: ['data.recipient_dealer.company_name', 'data.company'],
    label: 'Dealership Name (Firmenname Garage)',
    description: 'Offizieller Firmenname des Autohauses',
    example: 'Garage Muster AG',
    isDefined: true,
    dbName: 'member.company',
    parameter: 'data.recipient_dealer.company_name; data.company',
  },
  {
    category: 'Händlerdaten',
    field: 'Dealership ZIP',
    type: 'Texteingabe',
    tag: '[data.member.postal_code]',
    activeHostedTag: '%DEALER_POSTAL_CODE%',
    legacyTag: '%DEALERSHIP_ZIP%',
    aliases: ['data.member.postal_code', 'data.dealer_zip'],
    label: 'Dealership ZIP (Händler PLZ)',
    description: 'Postleitzahl des Händlers (aus member.postal_code)',
    example: '8001',
    isDefined: true,
    dbName: "member.postal_code",
    parameter: 'data.member.postal_code; data.dealer_zip',
  },
  {
    category: 'Händlerdaten',
    field: 'Dealership City',
    type: 'Texteingabe',
    tag: '[data.member.city]',
    activeHostedTag: '%DEALER_CITY%',
    legacyTag: '%DEALERSHIP_CITY_NAME%',
    aliases: ['data.member.city', 'data.dealer_city'],
    label: 'Dealership City (Händler Ortschaft)',
    description: 'Standort / Ortschaft des Händlers (aus member.city)',
    example: 'Zürich',
    isDefined: true,
    dbName: "member.city",
    parameter: 'data.member.city; data.dealer_city',
  },
  {
    category: 'Händlerdaten',
    field: 'Dealership ID',
    type: 'Texteingabe',
    tag: '[data.dealer.id]',
    activeHostedTag: '%DEALER_ID%',
    legacyTag: '%DEALERSHIP_ID%',
    aliases: ['data.dealer.id', 'data.dealer_id', 'data.member.id'],
    label: 'Dealership ID (Händler-ID)',
    description: 'Eindeutige ID des Händlers (aus dealer.id bzw. member.id)',
    example: '5829',
    isDefined: true,
    dbName: 'dealer.id',
    parameter: 'data.dealer.id; data.member.id',
  },

  // ==========================================
  // 5. Anfragen & Support
  // ==========================================
  {
    category: 'Anfragen & Support',
    field: 'Offer Received (Gebot)',
    type: 'Texteingabe',
    tag: '[data.bid_price]',
    activeHostedTag: '%BID_PRICE%',
    legacyTag: '%OFFER_RECEIVED%',
    aliases: ['data.bid_price'],
    label: 'Offer Received (Gebot in CHF)',
    description: 'Erhaltenes Gebot / Kaufpreisangebot',
    example: "CHF 70'000",
    isDefined: true,
    dbName: "select price from bid where car_id = {id};",
    parameter: 'data.bid_price',
  },
  {
    category: 'Anfragen & Support',
    field: 'Test Drive (Ja/Nein)',
    type: 'Texteingabe',
    tag: '[data.test_drive_date]',
    activeHostedTag: '%TEST_DRIVE_REQUESTED%',
    legacyTag: '%TEST_DRIVE_YESNO%',
    aliases: ['data.test_drive_date'],
    label: 'Test Drive (Ja/Nein)',
    description: 'Probefahrt gewünscht (Ja / Nein gemäss Datumsvorhandensein)',
    example: 'Ja',
    isDefined: true,
    dbName: "SELECT IF(test_drive_date IS NULL, 'No', 'Yes') FROM email_log;",
    parameter: 'data.test_drive_date (presence indicates request)',
  },
  {
    category: 'Anfragen & Support',
    field: 'Date for Test Drive',
    type: 'Datum Uhrzeit',
    tag: '[data.test_drive_date]',
    activeHostedTag: '%TEST_DRIVE_DATE%',
    legacyTag: '%DATE_FOR_TEST_DRIVE%',
    aliases: ['data.test_drive_date'],
    label: 'Date for Test Drive (Wunschtermin)',
    description: 'Datum und Uhrzeit für die Probefahrt',
    example: '15.10.2026 um 14:30 Uhr',
    isDefined: true,
    dbName: "SELECT test_drive_date FROM email_log;",
    parameter: 'data.test_drive_date',
  },
  {
    category: 'Anfragen & Support',
    field: 'Message to Dealership',
    type: 'Textbereich',
    tag: '[data.email_content]',
    activeHostedTag: '%MESSAGE_DEALER%',
    legacyTag: '%MESSAGE_WRITTEN_BY_USER_TO_DEALERSHIP%',
    aliases: ['data.email_content'],
    label: 'Message to Dealership',
    description: 'Nachrichtentext des Kunden an das Autohaus',
    example: 'Guten Tag, ich interessiere mich für eine Probefahrt am kommenden Samstag.',
    isDefined: true,
    dbName: "SELECT email_content FROM email_log ...",
    parameter: 'data.email_content',
  },
  {
    category: 'Anfragen & Support',
    field: 'Message to Private Seller',
    type: 'Textbereich',
    tag: '[data.email_content]',
    activeHostedTag: '%MESSAGE_SELLER%',
    legacyTag: '%MESSAGE_WRITTEN_BY_USER_TO_PRIVATE_SELLER%',
    aliases: ['data.email_content'],
    label: 'Message to Private Seller',
    description: 'Nachrichtentext des Interessenten an den Privatverkäufer',
    example: 'Guten Tag, ist das Fahrzeug unfallfrei und Serviceheft gepflegt?',
    isDefined: true,
    dbName: "SELECT email_content FROM email_log ...",
    parameter: 'data.email_content',
  },
  {
    category: 'Anfragen & Support',
    field: 'Message to Support Team',
    type: 'Textbereich',
    tag: '[data.email_content]',
    activeHostedTag: '%MESSAGE_SUPPORT%',
    legacyTag: '%MESSAGE_TO_SUPPORT_TEAM_AUTOLINA_CONTACT_PAGE%',
    aliases: ['data.email_content'],
    label: 'Message to Support Team',
    description: 'Nachrichtentext an das autolina Support-Team (Kontaktformular)',
    example: 'Bitte prüfen Sie die Freischaltung meines neuen Händler-Accounts.',
    isDefined: true,
    dbName: "SELECT email_content FROM email_log",
    parameter: 'data.email_content',
  },

  // ==========================================
  // 6. Account & Registrierung
  // ==========================================
  {
    category: 'Account & Registrierung',
    field: 'Confirmation Link Registration',
    type: 'Texteingabe',
    tag: '[data.verification_url]',
    activeHostedTag: '%VERIFICATION_URL%',
    legacyTag: '%CONFIRMATION_LINK%',
    aliases: ['data.verification_url'],
    label: 'Confirmation Link Registration',
    description: 'Aktivierungslink für Registrierung (Token)',
    example: 'https://member.autolina.ch/verify?token=abc123xyz',
    isDefined: true,
    dbName: 'verification_url',
    parameter: 'data.verification_url',
  },
  {
    category: 'Account & Registrierung',
    field: 'Reset Password Link',
    type: 'Texteingabe',
    tag: '[data.reset_link]',
    activeHostedTag: '%RESET_LINK%',
    legacyTag: '%RESET_PASSWORD_LINK%',
    aliases: ['data.reset_link'],
    label: 'Reset Password Link',
    description: 'Passwort-Reset-Link (24h Gültigkeit)',
    example: 'https://member.autolina.ch/reset-password?token=def456uvw',
    isDefined: true,
    dbName: "SELECT concat('https://member.autolina.ch/reset-password?token=',token) ...",
    parameter: 'data.reset_link',
  },
  {
    category: 'Account & Registrierung',
    field: 'Passcode (Token)',
    type: 'Texteingabe',
    tag: '[data.code]',
    activeHostedTag: '%PASSCODE%',
    legacyTag: '%PASSCODE%',
    aliases: ['data.code', 'data.token'],
    label: 'Passcode (Token)',
    description: 'Sicherheits-Token / Bestätigungscode',
    example: '849204',
    isDefined: true,
    dbName: "SELECT token FROM `member_password_resets`",
    parameter: 'data.code; data.token',
  },

  // ==========================================
  // 7. Allgemeine Daten
  // ==========================================
  {
    category: 'Allgemeine Daten',
    field: 'Website Link',
    type: 'Texteingabe',
    tag: '[data.url]',
    activeHostedTag: '%WEBSITE_URL%',
    legacyTag: '%LINK_TO_WEBSITE%',
    aliases: ['data.url'],
    label: 'Website Link',
    description: 'Direktlink zur autolina Plattform oder Zielseite',
    example: 'https://www.autolina.ch',
    isDefined: true,
    parameter: 'data.url; root to',
  },
  {
    category: 'Allgemeine Daten',
    field: 'Image / Graphic URL',
    type: 'Texteingabe',
    tag: '[data.image_url]',
    activeHostedTag: '%IMAGE_URL%',
    legacyTag: '%IMAGE%',
    aliases: ['data.image_url'],
    label: 'Image / Graphic URL',
    description: 'Bild-URL für Grafiken und Banner',
    example: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
    isDefined: true,
    parameter: 'data.image_url',
  },
  {
    category: 'Allgemeine Daten',
    field: 'ZIP Code (PLZ)',
    type: 'Texteingabe',
    tag: '[data.postal_code]',
    activeHostedTag: '%POSTAL_CODE%',
    legacyTag: '%ZIP_CODE%',
    aliases: ['data.postal_code'],
    label: 'ZIP Code (PLZ)',
    description: 'Postleitzahl der Adresse',
    example: '8004',
    isDefined: true,
    dbName: "SELECT member.postal_code FROM `member` where member.id = {id}",
    parameter: 'data.postal_code',
  },
  {
    category: 'Allgemeine Daten',
    field: 'City (Stadt)',
    type: 'Texteingabe',
    tag: '[data.city]',
    activeHostedTag: '%CITY%',
    legacyTag: '%STADT%',
    aliases: ['data.city'],
    label: 'City (Stadt)',
    description: 'Wohnort / Ortschaft',
    example: 'Zürich',
    isDefined: true,
    dbName: "SELECT member.city FROM `member` where member.id = {id}",
    parameter: 'data.city',
  },
  {
    category: 'Allgemeine Daten',
    field: 'Address (Adresse)',
    type: 'Texteingabe',
    tag: '[data.address]',
    activeHostedTag: '%ADDRESS%',
    legacyTag: '%ADDRESS%',
    aliases: ['data.address'],
    label: 'Address (Adresse)',
    description: 'Strasse und Hausnummer',
    example: 'Badenerstrasse 47',
    isDefined: true,
    dbName: "SELECT member.address FROM `member` where member.id = {id}",
    parameter: 'data.address',
  },
  {
    category: 'Allgemeine Daten',
    field: 'Preferred Language (Sprache)',
    type: 'Texteingabe',
    tag: '[data.preferred_language]',
    activeHostedTag: '%PREFERRED_LANGUAGE%',
    legacyTag: '%PREFERRED_LANGUAGE%',
    aliases: ['data.preferred_language'],
    label: 'Preferred Language (Sprache)',
    description: 'Bevorzugte Korrespondenzsprache (Deutsch, Französisch, Italienisch)',
    example: 'Deutsch',
    isDefined: true,
    dbName: 'member.language',
    parameter: 'data.preferred_language',
  },
  {
    category: 'Allgemeine Daten',
    field: 'Canton (Kanton)',
    type: 'Texteingabe',
    tag: '[data.canton]',
    activeHostedTag: '%CANTON%',
    legacyTag: '%KANTON%',
    aliases: ['data.canton'],
    label: 'Canton (Kanton)',
    description: 'Schweizer Wohnkanton (z. B. ZH, BE, AG)',
    example: 'ZH',
    isDefined: true,
    dbName: 'member.canton',
    parameter: 'data.canton',
  },

  // ==========================================
  // 8. Undefined (Nicht im Backend definiert -> ROT)
  // ==========================================
  {
    category: 'Nicht definiert',
    field: 'Model Type',
    type: 'Texteingabe',
    tag: '[data.car.model_type]',
    activeHostedTag: '%CAR_MODEL_TYPE%',
    legacyTag: '%MODEL_TYPE%',
    aliases: ['data.car.model_type'],
    label: 'Model Type',
    description: 'Modellvariante / Ausführung (im Backend nicht definiert)',
    example: 'Performance 4MATIC+',
    isDefined: false, // ❌ Nicht definiert
    dbName: "SELECT car.model_type FROM `car` WHERE `id` = {id}",
    parameter: 'Not defined in Autolina Emails Types',
    statusNote: 'Nicht im Backend definiert',
  },
  {
    category: 'Nicht definiert',
    field: 'Previous Price',
    type: 'Texteingabe',
    tag: '[data.car.previous_price]',
    activeHostedTag: '%CAR_PREVIOUS_PRICE%',
    legacyTag: '%PREVIOUS_PRICE%',
    aliases: ['data.car.previous_price'],
    label: 'Previous Price (Vorheriger Preis)',
    description: 'Bisheriger Preis vor Reduktion (im Backend nicht definiert)',
    example: "CHF 76'900",
    isDefined: false, // ❌ Nicht definiert
    dbName: '-',
    parameter: 'Not defined in Autolina Emails Types',
    statusNote: 'Nicht im Backend definiert',
  },
  {
    category: 'Nicht definiert',
    field: 'Category of Support Request',
    type: 'Texteingabe',
    tag: '[data.support_category]',
    activeHostedTag: '%SUPPORT_CATEGORY%',
    legacyTag: '%CATEGORY_OF_SUPPORT_REQUEST_CONTACT_PAGE%',
    aliases: ['data.support_category'],
    label: 'Category of Support Request',
    description: 'Themenbereich der Support-Anfrage (Kontaktseite)',
    example: 'Inserateverwaltung & Freischaltung',
    isDefined: false, // ❌ Nicht definiert
    dbName: '-',
    parameter: 'Fehlt im Car-Response; unklar für das Backend-Team',
    statusNote: 'Nicht im Car-Response / Unklar wohin zu senden',
  },
  {
    category: 'Nicht definiert',
    field: 'Link for Upgrade',
    type: 'Texteingabe',
    tag: '[data.upgrade_url]',
    activeHostedTag: '%UPGRADE_URL%',
    legacyTag: '%LINK_FOR_UPGRADE%',
    aliases: ['data.upgrade_url'],
    label: 'Link for Upgrade',
    description: 'Direktlink zum Paket-Upgrade (im Backend nicht definiert)',
    example: 'https://member.autolina.ch/upgrade',
    isDefined: false, // ❌ Nicht definiert
    dbName: '-',
    parameter: 'Fehlt im Car-Response (last_step_url ist Wizard-Resume-URL, kein Upgrade-Link)',
    statusNote: 'Nicht im Car-Response / Unklar wohin zu senden',
  },
  {
    category: 'Nicht definiert',
    field: 'Account Deletion Date',
    type: 'Datum',
    tag: '[data.account_deleted_at]',
    activeHostedTag: '%ACCOUNT_DELETED_AT%',
    legacyTag: '%ACCOUNT_DELETION_DATE%',
    aliases: ['data.account_deleted_at'],
    label: 'Account Deletion Date',
    description: 'Datum der Kontolöschung (erst nach Soft-Deletion gesetzt)',
    example: '15.11.2026',
    isDefined: false, // ❌ Nicht definiert
    dbName: "member.deleted_at",
    parameter: 'Fehlt im Car-Response (member.deleted_at wird erst NACH Soft-Deletion gesetzt)',
    statusNote: 'Nicht im Car-Response / Unklar wohin zu senden',
  },
  {
    category: 'Nicht definiert',
    field: 'Account Accepted Terms & Privacy',
    type: 'Texteingabe',
    tag: '[data.terms_accepted]',
    activeHostedTag: '%TERMS_ACCEPTED%',
    legacyTag: '%ACCOUNT_ACCEPTED_TERMS%',
    aliases: ['data.terms_accepted'],
    label: 'Account Accepted Terms & Privacy',
    description: 'Status Zustimmung AGB & Datenschutz',
    example: 'Ja, akzeptiert am 01.09.2026',
    isDefined: false, // ❌ Nicht definiert
    dbName: '-',
    parameter: 'Fehlt im Car-Response; unklar woher die Zustimmung bezogen werden soll',
    statusNote: 'Nicht im Car-Response / Unklar wohin zu senden',
  },
];

// Schneller Key-Value Zugriff auf alle System-Tags (IT-Standard data.xxx)
export const SYSTEM_TAGS = {
  // Private person information
  salutation: '[data.recipient_title]',
  firstname: '[data.first_name]',
  lastname: '[data.recipient_name]',
  phone: '[data.phone]',
  email: '[data.email]',
  firstNamePrivateSeller: '[data.first_name]',
  lastNamePrivateSeller: '[data.last_name]',
  // Vehicle information
  listingId: '[data.car.id]',
  make: '[data.make]',
  model: '[data.model]',
  modelType: '[data.car.model_type]', // ❌ Nicht definiert
  price: '[data.car.price]',
  previousPrice: '[data.car.previous_price]', // ❌ Nicht definiert
  firstRegistration: '[data.car.first_reg_date]',
  mileage: '[data.car.mileage]',
  powerHp: '[data.car.hourse_power]', // ✅ Definiert im Car-Response (API: hourse_power in PS)
  powerKw: '[data.car_detail.kilowatt_power]', // ✅ Definiert im Car-Response (kW)
  fuelType: '[data.car.fuel_type_translated]', // ✅ Definiert im Car-Response (Label)
  drivetrain: '[data.car.drive_train_translated]', // ✅ Definiert im Car-Response (Label)
  transmission: '[data.car.transmission_type_translated]', // ✅ Definiert im Car-Response (Label)
  linkToVehicle: '[data.car.car_url]',
  offerReceived: '[data.bid_price]',
  imageOfListing: '[data.car.image_url]',
  // Subscription
  listingPackage: '[data.package_name]',
  dateOfListing: '[data.car.ad_start_date]', // ✅ Definiert im Car-Response (ad_start_date)
  amountPaidForListing: '[data.package_price]',
  expirationDateOfListing: '[data.package_end_date]',
  // Dealership information
  salutationDealershipRep: '[data.recipient_dealer.title]',
  firstNameDealershipRep: '[data.member.first_name]', // ✅ Definiert im Car-Response (member.first_name)
  lastNameDealershipRep: '[data.last_name]',
  dealershipName: '[data.recipient_dealer.company_name]',
  dealershipZip: '[data.member.postal_code]', // ✅ Definiert im Car-Response (member.postal_code)
  dealershipCityName: '[data.member.city]', // ✅ Definiert im Car-Response (member.city)
  dealershipId: '[data.dealer.id]', // ✅ Definiert im Car-Response (dealer.id / member.id)
  // Transactional information
  testDriveYesNo: '[data.test_drive_date]',
  dateForTestDrive: '[data.test_drive_date]',
  msgToDealership: '[data.email_content]',
  msgToPrivateSeller: '[data.email_content]',
  supportCategory: '[data.support_category]', // ❌ Nicht im Car-Response / Unklar wohin zu senden
  msgToSupport: '[data.email_content]',
  // Technical fields
  confirmationLink: '[data.verification_url]',
  verificationUrl: '[data.verification_url]',
  resetPasswordLink: '[data.reset_link]',
  resetLink: '[data.reset_link]',
  passcode: '[data.code]',
  code: '[data.code]',
  token: '[data.code]',
  lastStepUrl: '[data.last_step_url]', // ✅ Definiert im Car-Response (Wizard Resume URL)
  linkForUpgrade: '[data.upgrade_url]', // ❌ Nicht definiert (last_step_url ist Wizard-Resume, kein Upgrade)
  linkForRenewal: '[data.renew_url]',
  renewUrl: '[data.renew_url]',
  accountDeletionDate: '[data.account_deleted_at]', // ❌ Nicht definiert (deleted_at erst nach Soft-Deletion)
  accountAcceptedTerms: '[data.terms_accepted]', // ❌ Nicht im Car-Response vorhanden
  // Allgemeine Details
  linkToWebsite: '[data.url]',
  image: '[data.image_url]',
  zipCode: '[data.postal_code]',
  stadt: '[data.city]',
  address: '[data.address]',
  preferredLanguage: '[data.preferred_language]',
  kanton: '[data.canton]',
  // Komfort-Kombinationen
  greetingCombined: '[data.recipient_title] [data.recipient_name]',
  greetingFull: 'Guten Tag [data.recipient_title] [data.recipient_name],',
} as const;

export const DEFAULT_SAMPLE_SYSTEM_VALUES: Record<string, string> = {
  // ==========================================
  // IT data.xxx Notation (Offizieller Standard)
  // ==========================================
  'data.renew_url': 'https://member.autolina.ch/renew?id=984210',
  'data.first_name': 'Max',
  'data.recipient_name': 'Muster',
  'data.last_name': 'Muster',
  'data.recipient_title': 'Herr',
  'data.title': 'Herr',
  'data.phone': '+41 44 123 45 67',
  'data.email': 'max.muster@autolina.ch',
  'data.from_email': 'max.muster@autolina.ch',
  'data.member_email': 'max.muster@autolina.ch',
  'data.recipient_email': 'max.muster@autolina.ch',
  'data.car.id': '984210',
  'data.car_id': '984210',
  'data.make': 'Mercedes-Benz',
  'data.model': 'AMG GT 63 S E',
  'data.car.price': "CHF 72'500",
  'data.car_price': "CHF 72'500",
  'data.car.first_reg_date': '06.2024',
  'data.first_registration_date': '06.2024',
  'data.car.mileage': "42'500 km",
  // Car response Spezifikationen (neu bestätigt)
  'data.car.hourse_power': '150 PS',
  'data.hourse_power': '150 PS',
  'data.car.power_hp': '150 PS',
  'data.car_detail.kilowatt_power': '110 kW',
  'data.car.fuel_type_translated': 'Benzin',
  'data.fuel_type_translated': 'Benzin',
  'data.car.fuel_type': 'Benzin',
  'data.car.drive_train_translated': 'Allrad',
  'data.drive_train_translated': 'Allrad',
  'data.car.drivetrain': 'Allrad',
  'data.car.transmission_type_translated': 'Automat',
  'data.transmission_type_translated': 'Automat',
  'data.car.transmission': 'Automat',
  'data.car.ad_start_date': '2025-01-01',
  'data.ad_start_date': '2025-01-01',
  'data.date_of_listing': '2025-01-01',
  'data.member.first_name': 'Anna',
  'data.first_name_dealer': 'Anna',
  'data.recipient_dealer.first_name': 'Anna',
  'data.member.postal_code': '8001',
  'data.dealer_zip': '8001',
  'data.member.city': 'Zürich',
  'data.dealer_city': 'Zürich',
  'data.dealer.id': '5829',
  'data.member.id': '5829',
  'data.dealer_id': '5829',
  'data.last_step_url': 'https://member.autolina.ch/wizard/resume',
  'data.car.car_url': 'https://www.autolina.ch/auto/mercedes-benz-amg-gt/984210',
  'data.listing_url': 'https://www.autolina.ch/auto/mercedes-benz-amg-gt/984210',
  'data.bid_price': "CHF 70'000",
  'data.car.image_url': 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
  'data.package_name': 'Premium Top-Listing',
  'data.package_price': 'CHF 89.00',
  'data.package_end_date': '31.10.2026',
  'data.car_ad_end_date': '31.10.2026',
  'data.end_date': '31.10.2026',
  'data.recipient_dealer.title': 'Herr',
  'data.recipient_dealer.company_name': 'Garage Muster AG',
  'data.company': 'Garage Muster AG',
  'data.test_drive_date': '15.10.2026 um 14:30 Uhr',
  'data.email_content': 'Guten Tag, ich interessiere mich für dieses Fahrzeug und freue mich auf Ihre Rückmeldung.',
  'data.verification_url': 'https://member.autolina.ch/verify?token=abc123xyz',
  'data.reset_link': 'https://member.autolina.ch/reset-password?token=def456uvw',
  'data.code': '849204',
  'data.token': '849204',
  'data.url': 'https://www.autolina.ch',
  'data.image_url': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
  'data.postal_code': '8004',
  'data.city': 'Zürich',
  'data.address': 'Badenerstrasse 47',
  'data.preferred_language': 'Deutsch',
  'data.canton': 'ZH',

  // Noch fehlende / unklare Tags (Fallbacks für Vorschau)
  'data.car.model_type': 'Performance 4MATIC+',
  'data.car.previous_price': "CHF 76'900",
  'data.support_category': 'Inserateverwaltung & Freischaltung',
  'data.upgrade_url': 'https://member.autolina.ch/upgrade',
  'data.account_deleted_at': '15.11.2026',
  'data.terms_accepted': 'Ja, akzeptiert am 01.09.2026',

  // ==========================================
  // Offizielle ActiveCampaign %TAG% (Active Hosted Standard)
  // ==========================================
  CONTACT_SALUTATION: 'Herr',
  CONTACT_FIRST_NAME: 'Max',
  CONTACT_LAST_NAME: 'Muster',
  CONTACT_PHONE: '+41 44 123 45 67',
  CONTACT_EMAIL: 'max.muster@autolina.ch',
  SELLER_FIRST_NAME: 'Thomas',
  SELLER_LAST_NAME: 'Brunner',
  CAR_ID: '984210',
  CAR_MAKE: 'Mercedes-Benz',
  CAR_MODEL: 'AMG GT 63 S E',
  CAR_PRICE: "CHF 72'500",
  CAR_FIRST_REG_DATE: '06.2024',
  CAR_MILEAGE: "42'500 km",
  CAR_HOURSE_POWER: '150 PS',
  CAR_FUEL_TYPE: 'Benzin',
  CAR_DRIVE_TRAIN: 'Allrad',
  CAR_TRANSMISSION: 'Automat',
  CAR_IMAGE_URL: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
  CAR_URL: 'https://www.autolina.ch/auto/mercedes-benz-amg-gt/984210',
  PACKAGE_NAME: 'Premium Top-Listing',
  CAR_AD_START_DATE: '2025-01-01',
  PACKAGE_PRICE: 'CHF 89.00',
  PACKAGE_END_DATE: '31.10.2026',
  LAST_STEP_URL: 'https://member.autolina.ch/wizard/resume',
  RENEW_URL: 'https://member.autolina.ch/renew?id=984210',
  DEALER_SALUTATION: 'Herr',
  DEALER_FIRST_NAME: 'Anna',
  DEALER_LAST_NAME: 'Keller',
  DEALER_COMPANY_NAME: 'Garage Muster AG',
  DEALER_POSTAL_CODE: '8001',
  DEALER_CITY: 'Zürich',
  DEALER_ID: '5829',
  BID_PRICE: "CHF 70'000",
  TEST_DRIVE_REQUESTED: 'Ja',
  TEST_DRIVE_DATE: '15.10.2026 um 14:30 Uhr',
  MESSAGE_DEALER: 'Guten Tag, ich interessiere mich für eine Probefahrt am kommenden Samstag.',
  MESSAGE_SELLER: 'Guten Tag, ist das Fahrzeug unfallfrei und Serviceheft gepflegt?',
  MESSAGE_SUPPORT: 'Bitte prüfen Sie die Freischaltung meines neuen Händler-Accounts.',
  VERIFICATION_URL: 'https://member.autolina.ch/verify?token=abc123xyz',
  RESET_LINK: 'https://member.autolina.ch/reset-password?token=def456uvw',
  PASSCODE: '849204',
  WEBSITE_URL: 'https://www.autolina.ch',
  IMAGE_URL: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
  POSTAL_CODE: '8004',
  CITY: 'Zürich',
  ADDRESS: 'Badenerstrasse 47',
  PREFERRED_LANGUAGE: 'Deutsch',
  CANTON: 'ZH',
  CAR_MODEL_TYPE: 'Performance 4MATIC+',
  CAR_PREVIOUS_PRICE: "CHF 76'900",
  SUPPORT_CATEGORY: 'Inserateverwaltung & Freischaltung',
  UPGRADE_URL: 'https://member.autolina.ch/upgrade',
  ACCOUNT_DELETED_AT: '15.11.2026',
  TERMS_ACCEPTED: 'Ja, akzeptiert am 01.09.2026',

  // ==========================================
  // Legacy %TAG% (Rückwärtskompatibilität)
  // ==========================================
  SALUTATION: 'Herr',
  FIRSTNAME: 'Max',
  LASTNAME: 'Muster',
  PHONE: '+41 44 123 45 67',
  EMAIL: 'max.muster@autolina.ch',
  FIRSTNAME_PRIVATE_SELLER: 'Thomas',
  NACHNAME_PRIVATE_SELLER: 'Brunner',
  LISTING_ID: '984210',
  MAKE: 'Mercedes-Benz',
  MODEL: 'AMG GT 63 S E',
  MODEL_TYPE: 'Performance 4MATIC+',
  PRICE: "CHF 72'500",
  PREVIOUS_PRICE: "CHF 76'900",
  FIRST_REGISTRATION: '06.2024',
  MILEAGE: "42'500 km",
  POWER_HP: '150 PS',
  FUEL_TYPE: 'Benzin',
  DRIVETRAIN: 'Allrad',
  TRANSMISSION: 'Automat',
  LINK_TO_VEHICLE: 'https://www.autolina.ch/auto/mercedes-benz-amg-gt/984210',
  OFFER_RECEIVED: "CHF 70'000",
  IMAGE_OF_LISTING: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80',
  LISTING_PACKAGE: 'Premium Top-Listing',
  DATE_OF_LISTING: '2025-01-01',
  AMOUNT_PAID_FOR_LISTING: 'CHF 89.00',
  EXPIRATION_DATE_OF_LISTING: '31.10.2026',
  SALUTATION_DEALERSHIP_REPRESENTATIVE: 'Herr',
  FIRST_NAME_DEALERSHIP_REPRESENTATIVE: 'Anna',
  LAST_NAME_DEALERSHIP_REPRESENTATIVE: 'Keller',
  DEALERSHIP_NAME: 'Garage Muster AG',
  DEALERSHIP_ZIP: '8001',
  DEALERSHIP_CITY_NAME: 'Zürich',
  DEALERSHIP_ID: '5829',
  TEST_DRIVE_YESNO: 'Ja',
  DATE_FOR_TEST_DRIVE: '15.10.2026 um 14:30 Uhr',
  MESSAGE_WRITTEN_BY_USER_TO_DEALERSHIP: 'Guten Tag, ich interessiere mich für eine Probefahrt am kommenden Samstag.',
  MESSAGE_WRITTEN_BY_USER_TO_PRIVATE_SELLER: 'Guten Tag, ist das Fahrzeug unfallfrei und Serviceheft gepflegt?',
  CATEGORY_OF_SUPPORT_REQUEST_CONTACT_PAGE: 'Inserateverwaltung & Freischaltung',
  MESSAGE_TO_SUPPORT_TEAM_AUTOLINA_CONTACT_PAGE: 'Bitte prüfen Sie die Freischaltung meines neuen Händler-Accounts.',
  CONFIRMATION_LINK: 'https://member.autolina.ch/verify?token=abc123xyz',
  RESET_PASSWORD_LINK: 'https://member.autolina.ch/reset-password?token=def456uvw',
  CODE: '849204',
  TOKEN: '849204',
  LINK_FOR_UPGRADE: 'https://member.autolina.ch/upgrade',
  LINK_FOR_RENEWAL: 'https://member.autolina.ch/renew?id=984210',
  ACCOUNT_DELETION_DATE: '15.11.2026',
  ACCOUNT_ACCEPTED_TERMS: 'Ja, akzeptiert am 01.09.2026',
  LINK_TO_WEBSITE: 'https://www.autolina.ch',
  IMAGE: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
  ZIP_CODE: '8004',
  STADT: 'Zürich',
};

function escapeRegex(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Konvertiert alle IT-Tags ([data.xxx], data.xxx, {{data.xxx}}) in den Texten in offizielle
 * ActiveCampaign / Active Hosted Tags (%CAR_PRICE%, %CONTACT_FIRST_NAME%, etc.).
 */
export function convertToActiveHostedTags(text: string): string {
  if (!text) return '';
  let result = text;

  for (const def of SYSTEM_TAGS_LIST) {
    if (!def.activeHostedTag) continue;
    const cleanIt = def.tag.replace(/^\[/, '').replace(/\]$/, '').trim();
    const escIt = escapeRegex(cleanIt);

    // [data.xxx]
    result = result.replace(new RegExp(`\\[\\s*${escIt}\\s*\\]`, 'g'), def.activeHostedTag);
    // {{data.xxx}} oder {data.xxx}
    result = result.replace(new RegExp(`\\{\\{\\s*${escIt}\\s*\\}\\}|\\{\\s*${escIt}\\s*\\}`, 'g'), def.activeHostedTag);

    // Aliase
    if (def.aliases) {
      for (const alias of def.aliases) {
        const cleanAlias = alias.replace(/^\[/, '').replace(/\]$/, '').trim();
        const escAlias = escapeRegex(cleanAlias);
        result = result.replace(new RegExp(`\\[\\s*${escAlias}\\s*\\]`, 'g'), def.activeHostedTag);
        result = result.replace(new RegExp(`\\{\\{\\s*${escAlias}\\s*\\}\\}|\\{\\s*${escAlias}\\s*\\}`, 'g'), def.activeHostedTag);
      }
    }

    // Wenn ein alter legacyTag im Text steht, z.B. %PRICE%, konvertiere zu %CAR_PRICE%
    if (def.legacyTag && def.legacyTag !== def.activeHostedTag) {
      const escLegacy = escapeRegex(def.legacyTag.replace(/%/g, ''));
      result = result.replace(new RegExp(`%${escLegacy}%`, 'g'), def.activeHostedTag);
    }
  }

  return result;
}

/**
 * Konvertiert ActiveCampaign Tags (%TAG%) in offizielle IT-Tags ([data.xxx]).
 */
export function convertToItTags(text: string): string {
  if (!text) return '';
  let result = text;

  for (const def of SYSTEM_TAGS_LIST) {
    if (!def.activeHostedTag || !def.tag) continue;
    const escAc = escapeRegex(def.activeHostedTag.replace(/%/g, ''));
    result = result.replace(new RegExp(`%${escAc}%`, 'g'), def.tag);

    if (def.legacyTag && def.legacyTag !== def.activeHostedTag) {
      const escLegacy = escapeRegex(def.legacyTag.replace(/%/g, ''));
      result = result.replace(new RegExp(`%${escLegacy}%`, 'g'), def.tag);
    }
  }

  return result;
}

/**
 * Ersetzt System-Tags mit Beispiel-Werten für die Live-Vorschau.
 * Unterstützt:
 * 1. Offizielle IT-Tags: data.renew_url, {{data.renew_url}}, {data.renew_url}, [data.renew_url]
 * 2. Legacy CRM-Tags: [%PRICE%], %PRICE%
 * 3. Deutsche Aliase: %Preis%, %Marke%, etc.
 */
export function replaceSystemTags(
  text: string,
  customValues: Partial<Record<string, string>> = {}
): string {
  if (!text) return '';
  const values = { ...DEFAULT_SAMPLE_SYSTEM_VALUES, ...customValues };

  let result = text;

  // 1. Sortiere Keys nach Länge absteigend, damit längere Pfade (z.B. data.car.first_reg_date)
  // vor kürzeren (z.B. data.car) ersetzt werden
  const sortedKeys = Object.keys(values).sort((a, b) => b.length - a.length);

  for (const key of sortedKeys) {
    const val = values[key];
    if (val === undefined) continue;

    const cleanKey = key.replace(/^\[/, '').replace(/\]$/, '').trim();

    if (cleanKey.startsWith('data.')) {
      const esc = escapeRegex(cleanKey);
      // [data.xxx]
      result = result.replace(new RegExp(`\\[\\s*${esc}\\s*\\]`, 'g'), val);
      // {{data.xxx}} oder {data.xxx}
      result = result.replace(new RegExp(`\\{\\{\\s*${esc}\\s*\\}\\}|\\{\\s*${esc}\\s*\\}`, 'g'), val);
      // isoliertes data.xxx (z.B. Wortgrenze)
      result = result.replace(new RegExp(`\\b${esc}\\b`, 'g'), val);
    } else {
      const esc = escapeRegex(cleanKey);
      // [%KEY%] und %KEY%
      result = result.replace(new RegExp(`\\[%${esc}%\\]`, 'g'), val);
      result = result.replace(new RegExp(`%${esc}%`, 'g'), val);
    }
  }

  // 2. Legacy / Deutsche Aliase für bestehende Newsletter-Texte
  result = result
    .replace(/%Anrede%/gi, values.SALUTATION || 'Herr')
    .replace(/%Nachname%/gi, values.LASTNAME || 'Muster')
    .replace(/%Vorname%/gi, values.FIRSTNAME || 'Max')
    .replace(/(%Mail%|%E-Mail%)/gi, values.EMAIL || 'max.muster@autolina.ch')
    .replace(/%Fahrzeugname%/gi, `${values.MAKE} ${values.MODEL} ${values.MODEL_TYPE}`.trim())
    .replace(/%Marke%/gi, values.MAKE || 'Mercedes-Benz')
    .replace(/%Modell%/gi, values.MODEL || 'AMG GT 63 S E')
    .replace(/%Preis%/gi, values.PRICE || "CHF 72'500")
    .replace(/%Datum%/gi, values.FIRST_REGISTRATION || '06.2024')
    .replace(/%KM%/gi, values.MILEAGE || "42'500 km")
    .replace(/%PS%/gi, values.POWER_HP || '843 PS')
    .replace(/%Schaltung%/gi, values.TRANSMISSION || 'AMG SPEEDSHIFT 9G')
    .replace(/%Energie%/gi, values.FUEL_TYPE || 'Plug-in-Hybrid')
    .replace(/%Antrieb%/gi, values.DRIVETRAIN || 'Allradantrieb')
    .replace(/%Firma%/gi, values.DEALERSHIP_NAME || 'Garage Muster AG')
    .replace(/%FirmaOrt%/gi, values.DEALERSHIP_CITY_NAME || 'Zürich')
    .replace(/%TerminDate%/gi, '15.10.2026')
    .replace(/%TerminTime%/gi, '14:30 Uhr')
    .replace(/%Reset%/gi, values.LINK_TO_WEBSITE || 'https://www.autolina.ch')
    .replace(/%Fahrzeugbild%/gi, values.IMAGE_OF_LISTING || 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80')
    .replace(/%Bild%/gi, values.IMAGE || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80');

  return result;
}

// ============================================================================
// 2. OFFIZIELLE ASSETS, CDN-URLS & PROPORTIONEN (ActiveCampaign CDN)
// ============================================================================

export const AUTOLINA_ASSET_URLS = {
  logo: 'https://autolina.activehosted.com/content/AGajEL/2026/10/06/89356b48-23e9-413e-a9e5-cfa5f590f9f2.png',
  appleBadge: 'https://autolina.activehosted.com/content/AGajEL/2026/10/06/89c5cddd-4606-4b9d-90a8-e3026df0ee1a.png',
  googlePlayBadge: 'https://autolina.activehosted.com/content/AGajEL/2026/10/06/d2f2578b-48f2-411f-bfba-a84c780747e1.png',
};

export const AUTOLINA_LIVE_LOGO_PNG = AUTOLINA_ASSET_URLS.logo;
export const APPLE_APP_STORE_BADGE_PNG = AUTOLINA_ASSET_URLS.appleBadge;
export const GOOGLE_PLAY_STORE_BADGE_PNG = AUTOLINA_ASSET_URLS.googlePlayBadge;

// Offizielle Store-Links gemäss Vorgabe
export const AUTOLINA_APP_STORE_URL = 'https://apps.apple.com/ch/app/autolina/id1200318326';
export const AUTOLINA_PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.autolina.ch&hl=de_CH';

/**
 * Exakte Spezifikationen & Proportionen zur Vermeidung von Outlook-Verzerrungen
 */
export const ASSET_SPECIFICATIONS = {
  logo: {
    naturalWidth: 689,
    naturalHeight: 162,
    aspectRatio: 689 / 162, // 4.253086 : 1
    aspectRatioRatioString: '4.253 : 1',
    headerDisplay: { width: 180, height: 42 }, // 180 / 4.253086 = 42.32 px
    footerDisplay: { width: 140, height: 33 }, // 140 / 4.253086 = 32.91 px
    retina2x: { width: 360, height: 84 },
    cdnUrl: AUTOLINA_LIVE_LOGO_PNG,
    codePng: AUTOLINA_LOGO_CODE_PNG,
  },
  appleBadge: {
    naturalWidth: 527,
    naturalHeight: 162,
    aspectRatio: 527 / 162, // 3.253086 : 1
    aspectRatioRatioString: '3.253 : 1',
    display: { width: 130, height: 40 }, // 130 / 3.253086 = 39.96 px ~ 40 px
    retina2x: { width: 260, height: 80 },
    cdnUrl: APPLE_APP_STORE_BADGE_PNG,
    codePng: APP_STORE_BADGE_CODE_PNG,
  },
  googlePlayBadge: {
    naturalWidth: 527,
    naturalHeight: 162,
    aspectRatio: 527 / 162, // 3.253086 : 1
    aspectRatioRatioString: '3.253 : 1',
    display: { width: 130, height: 40 }, // 130 / 3.253086 = 39.96 px ~ 40 px
    retina2x: { width: 260, height: 80 },
    cdnUrl: GOOGLE_PLAY_STORE_BADGE_PNG,
    codePng: GOOGLE_PLAY_BADGE_CODE_PNG,
  },
};

/**
 * autolina Logo HTML für E-Mails & Vorschau
 * Verwendet feste Pixel-Attribute und Inline-Styles für Outlook Word-Renderer
 */
export function getAutolinaLogoHtml(width = 180, height = 42, customUrl?: string): string {
  const src = customUrl || AUTOLINA_LIVE_LOGO_PNG;
  return `<img src="${src}" alt="autolina.ch" width="${width}" height="${height}" border="0" style="display:block;margin:0 auto;width:${width}px;max-width:${width}px;height:${height}px;max-height:${height}px;border:0;outline:none;text-decoration:none;" />`;
}

/**
 * Apple App Store Badge (100% E-Mail kompatibel, exaktes 3.253:1 Verhältnis)
 */
export function getAppleBadgeHtml(width = 130, height = 40): string {
  return `<a href="${AUTOLINA_APP_STORE_URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;display:inline-block;border:0;line-height:0;">
    <img src="${APPLE_APP_STORE_BADGE_PNG}" alt="Download on the App Store" width="${width}" height="${height}" border="0" style="display:block;width:${width}px;max-width:${width}px;height:${height}px;max-height:${height}px;border:0;border-radius:6px;outline:none;text-decoration:none;" />
  </a>`;
}

/**
 * Google Play Store Badge (100% E-Mail kompatibel, exaktes 3.253:1 Verhältnis)
 */
export function getGooglePlayBadgeHtml(width = 130, height = 40): string {
  return `<a href="${AUTOLINA_PLAY_STORE_URL}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;display:inline-block;border:0;line-height:0;">
    <img src="${GOOGLE_PLAY_STORE_BADGE_PNG}" alt="JETZT BEI Google Play" width="${width}" height="${height}" border="0" style="display:block;width:${width}px;max-width:${width}px;height:${height}px;max-height:${height}px;border:0;border-radius:6px;outline:none;text-decoration:none;" />
  </a>`;
}

// Social Media Links (Instagram, LinkedIn, Facebook, YouTube) als 100% E-Mail-kompatible Tabelle
export function getSocialMediaLinksHtml(): string {
  const links = [
    { name: 'Instagram', url: 'https://www.instagram.com/autolina.ch/' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/autolina-ch-ag/' },
    { name: 'Facebook', url: 'https://www.facebook.com/autolina.ch/' },
    { name: 'YouTube', url: 'https://www.youtube.com/@autolinach' },
  ];

  const cells = links
    .map(
      (link, idx) =>
        `<td align="center" style="padding:4px 10px;font-family:'Inter',Verdana,sans-serif;font-size:13px;font-weight:600;line-height:120%;">
          <a href="${link.url}" target="_blank" rel="noopener noreferrer" style="color:#000000;text-decoration:none;font-family:'Inter',Verdana,sans-serif;font-size:13px;font-weight:600;display:inline-block;">${link.name}</a>
        </td>${
          idx < links.length - 1
            ? `<td style="color:#CBD5E1;font-size:12px;line-height:1;padding:0 2px;vertical-align:middle;">&bull;</td>`
            : ''
        }`
    )
    .join('\n        ');

  return `<table role="presentation" align="center" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;border-collapse:collapse;">
      <tr>
        ${cells}
      </tr>
    </table>`;
}

/**
 * Prüft ob eine Bild-URL ein Platzhalter (%Bild%, %%Bild%% etc.) ist
 */
export function isPlaceholderGraphic(url?: string): boolean {
  if (!url || !url.trim()) return true;
  const trimmed = url.trim();
  if (trimmed.startsWith('%') || trimmed.endsWith('%')) return true;
  if (trimmed.startsWith('[data.') || trimmed.startsWith('data.')) return true;
  if (trimmed.toLowerCase().includes('platzhalter') || trimmed.toLowerCase().includes('placeholder')) return true;
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://') && !trimmed.startsWith('/') && !trimmed.startsWith('data:')) {
    return true;
  }
  return false;
}

/**
 * Formatiert den Platzhaltertext für Grafiken (z. B. %%Bild%%)
 */
export function formatPlaceholderTag(rawUrl?: string, defaultTag = 'Bild'): string {
  if (!rawUrl || !rawUrl.trim()) {
    return `%%${defaultTag}%%`;
  }
  const trimmed = rawUrl.trim();
  if (trimmed.startsWith('[data.') || trimmed.startsWith('data.') || trimmed.startsWith('{{data.')) {
    const inner = trimmed.replace(/^(\{\{|\{|\[)?/, '').replace(/(\}\}|\}|\])?$/, '').trim();
    return `[${inner}]`;
  }
  if (trimmed.startsWith('%%') && trimmed.endsWith('%%') && trimmed.length > 4) {
    return trimmed;
  }
  if (trimmed.startsWith('%') && trimmed.endsWith('%') && trimmed.length > 2) {
    const inner = trimmed.slice(1, -1).trim();
    return `%%${inner}%%`;
  }
  if (!trimmed.includes('/') && !trimmed.includes('.') && !trimmed.includes(':')) {
    return `%%${trimmed}%%`;
  }
  return `%%${defaultTag}%%`;
}

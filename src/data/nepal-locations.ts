/**
 * Minimal Nepal province list for the address form. Chitwan (in Bagmati
 * Province) is the priority since MAGHAU launches in Bharatpur — full
 * province/district/municipality cascading data can replace this once
 * we expand beyond Chitwan.
 */
export const provinces = [
  "Bagmati Province",
  "Gandaki Province",
  "Koshi Province",
  "Lumbini Province",
  "Madhesh Province",
  "Karnali Province",
  "Sudurpashchim Province",
] as const;

export const districtsByProvince: Record<string, string[]> = {
  "Bagmati Province": ["Chitwan", "Kathmandu", "Lalitpur", "Bhaktapur", "Makwanpur"],
  "Gandaki Province": ["Kaski", "Tanahun", "Syangja", "Lamjung"],
  "Koshi Province": ["Morang", "Sunsari", "Jhapa"],
  "Lumbini Province": ["Rupandehi", "Dang", "Banke"],
  "Madhesh Province": ["Parsa", "Bara", "Rautahat"],
  "Karnali Province": ["Surkhet", "Dailekh"],
  "Sudurpashchim Province": ["Kailali", "Kanchanpur"],
};

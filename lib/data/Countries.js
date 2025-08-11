/*
  TODO may need to move the resource to respective usage page
*/
const countries = [
  {
    code: 'US',
    label: 'United States',
    phone: '1',
    suggested: true,
    personRequirements: [
      'Valid Social Security Number (SSN) / ITIN',
      'Valid US phone number',
      'Valid address in the USA',
      'Government Issued ID or passport or driving license and proof of address document',
    ],
    businessRequirements: [
      'Certification of incorporation in the USA',
      'Address verification in the USA',
      'EIN verification document',
    ],
  },
  {
    code: 'BD',
    label: 'Bangladesh',
    phone: '880',
    personRequirements: [
      'Bangladeshi National ID (NID), passport or driving licence (Any Bangladeshi living anywhere in the world can apply)',
      'A copy of the recent utility bill of your present residence as address proof',
      'A copy of the bank document (Bank account/Credit card statement or photo of cheque book)',
    ],
    businessRequirements: [
      'Certification of incorporation in the USA',
      'Address verification in the USA',
      'EIN verification document',
    ],
  },
];

export const COUNTRY_US = countries[0];
export const COUNTRY_BD = countries[1];

export default countries;

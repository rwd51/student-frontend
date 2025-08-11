const districts = [
  {
    id: '35',
    in_division:'D',
    name: 'Bagerhat'
  },
  {
    id: '7',
    in_division:'B',
    name: 'Bandarban'
  },
  {
    id: '1',
    in_division:'A',
    name: 'Barguna'
  },
  {
    id: '2',
    in_division:'A',
    name: 'Barisal'
  },
  {
    id: '3',
    in_division:'A',
    name: 'Bhola'
  },
  {
    id: '45',
    in_division:'E',
    name: 'Bogra'
  },
  {
    id: '8',
    in_division:'B',
    name: 'Brahmanbaria'
  },
  {
    id: '9',
    in_division:'B',
    name: 'Chandpur'
  },
  {
    id: '49',
    in_division:'E',
    name: 'Chapai Nababganj'
  },
  {
    id: '10',
    in_division:'B',
    name: 'Chittagong'
  },
  {
    id: '36',
    in_division:'D',
    name: 'Chuadanga'
  },
  {
    id: '11',
    in_division:'B',
    name: 'Comilla'
  },
  {
    id: '12',
    in_division:'B',
    name: 'Cox\'s Bazar'
  },
  {
    id: '18',
    in_division:'C',
    name: 'Dhaka'
  },
  {
    id: '53',
    in_division:'F',
    name: 'Dinajpur'
  },
  {
    id: '19',
    in_division:'C',
    name: 'Faridpur'
  },
  {
    id: '13',
    in_division:'B',
    name: 'Feni'
  },
  {
    id: '54',
    in_division:'F',
    name: 'Gaibandha'
  },
  {
    id: '20',
    in_division:'C',
    name: 'Gazipur'
  },
  {
    id: '21',
    in_division:'C',
    name: 'Gopalganj'
  },
  {
    id: '61',
    in_division:'G',
    name: 'Habiganj'
  },
  {
    id: '22',
    in_division:'H',
    name: 'Jamalpur'
  },
  {
    id: '37',
    in_division:'D',
    name: 'Jessore'
  },
  {
    id: '4',
    in_division:'A',
    name: 'Jhalokati'
  },
  {
    id: '38',
    in_division:'D',
    name: 'Jhenaidah'
  },
  {
    id: '46',
    in_division:'E',
    name: 'Joypurhat'
  },
  {
    id: '14',
    in_division:'B',
    name: 'Khagrachhari'
  },
  {
    id: '39',
    in_division:'D',
    name: 'Khulna'
  },
  {
    id: '23',
    in_division:'C',
    name: 'Kishoregonj'
  },
  {
    id: '55',
    in_division:'F',
    name: 'Kurigram'
  },
  {
    id: '40',
    in_division:'D',
    name: 'Kushtia'
  },
  {
    id: '15',
    in_division:'B',
    name: 'Lakshmipur'
  },
  {
    id: '56',
    in_division:'F',
    name: 'Lalmonirhat'
  },
  {
    id: '24',
    in_division:'C',
    name: 'Madaripur'
  },
  {
    id: '41',
    in_division:'D',
    name: 'Magura'
  },
  {
    id: '25',
    in_division:'C',
    name: 'Manikganj'
  },
  {
    id: '62',
    in_division:'G',
    name: 'Maulvibazar'
  },
  {
    id: '42',
    in_division:'D',
    name: 'Meherpur'
  },
  {
    id: '26',
    in_division:'C',
    name: 'Munshiganj'
  },
  {
    id: '27',
    in_division:'H',
    name: 'Mymensingh'
  },
  {
    id: '47',
    in_division:'E',
    name: 'Naogaon'
  },
  {
    id: '43',
    in_division:'D',
    name: 'Narail'
  },
  {
    id: '28',
    in_division:'C',
    name: 'Narayanganj'
  },
  {
    id: '29',
    in_division:'C',
    name: 'Narsingdi'
  },
  {
    id: '48',
    in_division:'E',
    name: 'Natore'
  },
  {
    id: '30',
    in_division:'H',
    name: 'Netrakona'
  },
  {
    id: '57',
    in_division:'F',
    name: 'Nilphamari Zila'
  },
  {
    id: '16',
    in_division:'B',
    name: 'Noakhali'
  },
  {
    id: '50',
    in_division:'E',
    name: 'Pabna'
  },
  {
    id: '58',
    in_division:'F',
    name: 'Panchagarh'
  },
  {
    id: '5',
    in_division:'A',
    name: 'Patuakhali'
  },
  {
    id: '6',
    in_division:'A',
    name: 'Pirojpur'
  },
  {
    id: '31',
    in_division:'C',
    name: 'Rajbari'
  },
  {
    id: '51',
    in_division:'E',
    name: 'Rajshahi'
  },
  {
    id: '17',
    in_division:'B',
    name: 'Rangamati'
  },
  {
    id: '59',
    in_division:'F',
    name: 'Rangpur'
  },
  {
    id: '44',
    in_division:'D',
    name: 'Satkhira'
  },
  {
    id: '32',
    in_division:'C',
    name: 'Shariatpur'
  },
  {
    id: '33',
    in_division:'H',
    name: 'Sherpur'
  },
  {
    id: '52',
    in_division:'E',
    name: 'Sirajganj'
  },
  {
    id: '63',
    in_division:'G',
    name: 'Sunamganj'
  },
  {
    id: '64',
    in_division:'G',
    name: 'Sylhet'
  },
  {
    id: '34',
    in_division:'C',
    name: 'Tangail'
  },
  {
    id: '60',
    in_division:'F',
    name: 'Thakurgaon'
  },
];
export const modifiedDistricts = districts.map(district => ({
  value: district.name,
  label: district.name,
  id: district.id,
  in_division: district.in_division
}));
export default districts;
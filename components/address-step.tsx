'use client';

import { myProfileAtom } from '@/store/authAtoms';
import GenericStep from './generic-step';
import { useAtomValue } from 'jotai';
import { useState, useEffect } from 'react';
import { addressType } from '@/lib/types';
import { postOrPatchAddressInfo, getAddressInfo } from '@/lib/addresses';
import countries from '@/lib/data/Countries.js';
import states from '@/lib/data/States.js';
import divisions from '@/lib/data/divisions.js';
import districts from '@/lib/data/districts.js';
import thanas from '@/lib/data/thanas.js';

interface AddressData {
  id: number | null | undefined;
  country: string;
  address_line_1: string;
  address_line_2: string;
  city: string;
  division: string;
  district: string;
  thana: string;
  state: string;
  postal_code: string;
}

interface AddressStepProps {
  data: AddressData;
  onUpdate: (data: Partial<AddressData>) => void;
  onContinue: () => void;
  onStepChange: (step: number) => void;
  completedSteps: number[];
  continueButtonText?: string;
  currentStep: number;
}

// Helper functions to get location data
const getCountryByCode = (code: string) => {
  return countries.find((country) => country.code === code);
};

const getCountryByLabel = (label: string) => {
  return countries.find((country) => country.label === label);
};

const getDivisions = () => {
  return divisions.map((div) => div.label);
};

const getDistrictsByDivision = (divisionValue: string) => {
  const division = divisions.find((div) => div.label === divisionValue);
  if (!division) return [];

  return districts
    .filter((district) => district.in_division === division.value)
    .map((district) => district.name);
};

const getThanasByDistrict = (districtName: string) => {
  const district = districts.find((dist) => dist.name === districtName);
  if (!district) return [];

  return thanas
    .filter((thana) => thana.district_id === district.id)
    .map((thana) => thana.name);
};

const getStates = () => {
  return states.map((state) => state.label);
};

const getCitiesByState = (stateCode: string) => {
  // This would need to be expanded with actual city data
  // For now, returning popular cities for major states
  const popularCities: { [key: string]: string[] } = {
    CA: ['Los Angeles', 'San Francisco', 'San Diego', 'Sacramento', 'Fresno'],
    NY: ['New York', 'Buffalo', 'Rochester', 'Yonkers', 'Syracuse'],
    TX: ['Houston', 'Dallas', 'Austin', 'San Antonio', 'Fort Worth'],
    FL: ['Miami', 'Orlando', 'Tampa', 'Jacksonville', 'Fort Lauderdale'],
    IL: ['Chicago', 'Springfield', 'Peoria', 'Rockford', 'Naperville'],
    PA: ['Philadelphia', 'Pittsburgh', 'Allentown', 'Erie', 'Reading'],
    OH: ['Columbus', 'Cleveland', 'Cincinnati', 'Toledo', 'Akron'],
    MI: ['Detroit', 'Grand Rapids', 'Warren', 'Sterling Heights', 'Lansing'],
    NC: ['Charlotte', 'Raleigh', 'Greensboro', 'Durham', 'Winston-Salem'],
    GA: ['Atlanta', 'Augusta', 'Columbus', 'Macon', 'Savannah'],
  };

  return popularCities[stateCode] || ['City'];
};

const POSTAL_CODES = [
  '1000',
  '1205',
  '1207',
  '1212',
  '1216',
  '4000',
  '6000',
  '3100',
  '9000',
  '8000',
  '10001',
  '10002',
  '10003',
  '10004',
  '10005',
  '20001',
  '20002',
  '20003',
  '20004',
  '20005',
];

const POPULAR_AREAS = {
  Dhaka: [
    'House 10, Road 5, Dhanmondi',
    'Flat 3A, Road 11, Uttara Sector 7',
    'House 25, Road 32, Gulshan 2',
    'Apartment 5B, Mirpur DOHS',
    'House 15, Road 27, Banani',
    'Flat 2C, Bashundhara R/A',
    'House 8, Road 12, Lalmatia',
    'Apartment 4A, Mohammadpur',
  ],
  Chittagong: [
    'House 20, GEC Circle',
    'Flat 3B, Nasirabad Housing',
    'House 12, Agrabad C/A',
    'Apartment 2A, Halishahar Housing',
    'House 8, Panchlaish R/A',
    'Flat 4C, CDA Residential Area',
  ],
  default: [
    'House 10, Main Road',
    'Flat 2A, Housing Estate',
    'House 5, Station Road',
    'Apartment 3B, Model Town',
  ],
};

export default function AddressStep({
  data,
  onUpdate,
  onContinue,
  onStepChange,
  completedSteps,
  continueButtonText = 'Continue',
  currentStep,
}: AddressStepProps) {
  const userProfile = useAtomValue(myProfileAtom);
  const [isLoading, setIsLoading] = useState(false);
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Load existing address data on mount
  useEffect(() => {
    const loadExistingAddressData = async () => {
      if (isDataLoaded) return;

      try {
        const existingAddress = await getAddressInfo();
        console.log('existingAddress', existingAddress);

        if (existingAddress) {
          // Get the country label from the country code
          const selectedCountry = getCountryByCode(existingAddress.country);
          const countryLabel =
            selectedCountry?.label || existingAddress.country;

          // Get division label from value for UI display
          const selectedDivision = divisions.find(
            (div) => div.value === existingAddress.division
          );
          const divisionLabel =
            selectedDivision?.label || existingAddress.division || '';

          // Update the local state with existing address data
          onUpdate({
            id: existingAddress.id,
            country: countryLabel,
            address_line_1: existingAddress.address_line_1 || '',
            address_line_2: existingAddress.address_line_2 || '',
            city: existingAddress.city || '',
            division: divisionLabel,
            district: existingAddress.district || '',
            thana: existingAddress.thana || '',
            state: existingAddress.state || '',
            postal_code: existingAddress.postal_code || '',
          });
        }
      } catch (error) {
        console.error('Failed to load existing address data:', error);
      } finally {
        setIsDataLoaded(true);
      }
    };

    loadExistingAddressData();
  }, [isDataLoaded, onUpdate]);

  const handleContinue = async () => {
    setIsLoading(true);

    // Get the country code from the selected country label
    const selectedCountry = getCountryByLabel(data.country);
    const countryCode = selectedCountry?.code || data.country;

    // Base address data
    const baseAddressData = {
      id: data.id || null,
      country: countryCode,
      address_line_1: data.address_line_1,
      address_line_2: data.address_line_2,
      postal_code: data.postal_code,
      address_type: addressType.shipping,
      user:
        userProfile?.id ||
        JSON.parse(localStorage.getItem('user') || '{}').id ||
        null,
      completed: true,
      timestamp: new Date().toISOString(),
    };

    // Add country-specific fields
    let addressData;
    if (countryCode === 'BD') {
      // Get division value from label for API submission
      const selectedDivision = divisions.find(
        (div) => div.label === data.division
      );
      const divisionValue = selectedDivision?.value || data.division;

      // Bangladesh specific fields
      addressData = {
        ...baseAddressData,
        division: divisionValue,
        district: data.district,
        thana: data.thana,
      };
    } else if (countryCode === 'US') {
      // US specific fields
      let stateCode = data.state;
      if (data.state) {
        const stateMap: { [key: string]: string } = {
          Alabama: 'AL',
          Alaska: 'AK',
          Arizona: 'AZ',
          Arkansas: 'AR',
          California: 'CA',
          Colorado: 'CO',
          Connecticut: 'CT',
          Delaware: 'DE',
          Florida: 'FL',
          Georgia: 'GA',
          Hawaii: 'HI',
          Idaho: 'ID',
          Illinois: 'IL',
          Indiana: 'IN',
          Iowa: 'IA',
          Kansas: 'KS',
          Kentucky: 'KY',
          Louisiana: 'LA',
          Maine: 'ME',
          Maryland: 'MD',
          Massachusetts: 'MA',
          Michigan: 'MI',
          Minnesota: 'MN',
          Mississippi: 'MS',
          Missouri: 'MO',
          Montana: 'MT',
          Nebraska: 'NE',
          Nevada: 'NV',
          'New Hampshire': 'NH',
          'New Jersey': 'NJ',
          'New Mexico': 'NM',
          'New York': 'NY',
          'North Carolina': 'NC',
          'North Dakota': 'ND',
          Ohio: 'OH',
          Oklahoma: 'OK',
          Oregon: 'OR',
          Pennsylvania: 'PA',
          'Rhode Island': 'RI',
          'South Carolina': 'SC',
          'South Dakota': 'SD',
          Tennessee: 'TN',
          Texas: 'TX',
          Utah: 'UT',
          Vermont: 'VT',
          Virginia: 'VA',
          Washington: 'WA',
          'West Virginia': 'WV',
          Wisconsin: 'WI',
          Wyoming: 'WY',
        };
        stateCode = stateMap[data.state] || data.state;
      }
      addressData = {
        ...baseAddressData,
        city: data.city,
        state: stateCode,
      };
    } else {
      // Default case - include all fields
      addressData = {
        ...baseAddressData,
        city: data.city,
        division: data.division,
        district: data.district,
        thana: data.thana,
        state: data.state,
      };
    }

    try {
      const response = await postOrPatchAddressInfo(addressData, data.id);
      const id = response.data.id;
      onUpdate({ id: id });
      onContinue();
    } catch (error: any) {
      console.error('Failed to save address step:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Get country code for dynamic questions
  const selectedCountry = getCountryByLabel(data.country);
  const countryCode = selectedCountry?.code || '';

  const questions = [
    {
      key: 'country',
      title: 'Which country do you live in?',
      placeholder: 'Search for your country...',
      suggestions: countries.map((country) => country.label),
      type: 'text' as const,
    },
    {
      key: 'address_line_1',
      title: "What's your full address?",
      placeholder: 'Enter your complete address...',
      suggestions:
        data.country === 'BD' && data.district
          ? POPULAR_AREAS[data.district as keyof typeof POPULAR_AREAS] ||
            POPULAR_AREAS.default
          : POPULAR_AREAS.default,
      type: 'text' as const,
    },
    {
      key: 'address_line_2',
      title: 'Additional address information (optional)',
      placeholder: 'Apartment, suite, unit, etc...',
      suggestions: [],
      type: 'text' as const,
      optional: true,
    },
    // Bangladesh specific questions
    ...(countryCode === 'BD'
      ? [
          {
            key: 'division',
            title: 'Which division do you live in?',
            placeholder: 'Search for your division...',
            suggestions: getDivisions(),
            type: 'text' as const,
          },
          {
            key: 'district',
            title: 'Which district do you live in?',
            placeholder: 'Search for your district...',
            suggestions: getDistrictsByDivision(data.division),
            type: 'text' as const,
          },
          {
            key: 'thana',
            title: 'Which thana/upazila do you live in?',
            placeholder: 'Search for your thana...',
            suggestions: getThanasByDistrict(data.district),
            type: 'text' as const,
          },
        ]
      : []),
    // US specific questions
    ...(countryCode === 'US'
      ? [
          {
            key: 'state',
            title: 'Which state do you live in?',
            placeholder: 'Search for your state...',
            suggestions: getStates(),
            type: 'text' as const,
          },
          {
            key: 'city',
            title: 'Which city do you live in?',
            placeholder: 'Enter your city...',
            suggestions: getCitiesByState(data.state),
            type: 'text' as const,
          },
        ]
      : []),
    // Other countries - show all fields
    ...(countryCode !== 'BD' && countryCode !== 'US'
      ? [
          {
            key: 'city',
            title: 'Which city do you live in?',
            placeholder: 'Enter your city...',
            suggestions: [],
            type: 'text' as const,
          },
          {
            key: 'state',
            title: 'Which state/province do you live in?',
            placeholder: 'Enter your state/province...',
            suggestions: [],
            type: 'text' as const,
          },
        ]
      : []),
    {
      key: 'postal_code',
      title: "What's your postal code?",
      placeholder: 'Enter your postal code...',
      suggestions: POSTAL_CODES,
      type: 'text' as const,
    },
  ];

  return (
    <GenericStep
      stepNumber={currentStep}
      stepTitle='Address Information'
      questions={questions}
      data={data}
      onUpdate={onUpdate}
      onContinue={handleContinue}
      onStepChange={onStepChange}
      completedSteps={completedSteps}
      continueButtonText={isLoading ? 'Saving...' : continueButtonText}
      isLoading={isLoading}
    />
  );
}

'use client';

import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import { StaticDatePicker } from '@mui/x-date-pickers/StaticDatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useState, useEffect } from 'react';

import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';

interface DatePickerProps {
  date?: Date;
  onDateChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  label?: string;
}

interface InlineDatePickerProps {
  date?: Date;
  onDateChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  label?: string;
}

interface DropdownDatePickerProps {
  date?: Date;
  onDateChange?: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  label?: string;
}

// Dark theme for MUI components
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#3b82f6', // blue-500
    },
    background: {
      default: '#1e293b', // slate-800
      paper: '#1e293b', // slate-700
    },
    text: {
      primary: '#f1f5f9', // slate-100
      secondary: '#cbd5e1', // slate-300
      disabled: '#64748b', // slate-500
    },
  },
});

// Generate arrays for dropdown options
const months = [
  { value: '0', label: 'January' },
  { value: '1', label: 'February' },
  { value: '2', label: 'March' },
  { value: '3', label: 'April' },
  { value: '4', label: 'May' },
  { value: '5', label: 'June' },
  { value: '6', label: 'July' },
  { value: '7', label: 'August' },
  { value: '8', label: 'September' },
  { value: '9', label: 'October' },
  { value: '10', label: 'November' },
  { value: '11', label: 'December' },
];

const generateDays = (year: number, month: number) => {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  return Array.from({ length: daysInMonth }, (_, i) => ({
    value: String(i + 1),
    label: String(i + 1),
  }));
};

const generateYears = () => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear - 100; i <= currentYear + 10; i++) {
    years.push({ value: String(i), label: String(i) });
  }
  return years.reverse();
};

// Dropdown Date Picker Component
function DropdownDatePicker({
  date,
  onDateChange,
  placeholder = 'Select date',
  disabled = false,
  className,
  label,
}: DropdownDatePickerProps) {
  const currentDate =
    date instanceof Date && !isNaN(date.getTime()) ? date : new Date();
  const [selectedDay, setSelectedDay] = useState(String(currentDate.getDate()));
  const [selectedMonth, setSelectedMonth] = useState(
    String(currentDate.getMonth())
  );
  const [selectedYear, setSelectedYear] = useState(
    String(currentDate.getFullYear())
  );

  const years = generateYears();
  const days = generateDays(parseInt(selectedYear), parseInt(selectedMonth));

  // Update selected values when date prop changes
  useEffect(() => {
    if (date instanceof Date && !isNaN(date.getTime())) {
      setSelectedDay(String(date.getDate()));
      setSelectedMonth(String(date.getMonth()));
      setSelectedYear(String(date.getFullYear()));
    }
  }, [date]);

  const handleDateChange = (day: string, month: string, year: string) => {
    const newDate = new Date(parseInt(year), parseInt(month), parseInt(day));
    if (!isNaN(newDate.getTime())) {
      onDateChange?.(newDate);
    }
  };

  const handleDayChange = (day: string) => {
    setSelectedDay(day);
    handleDateChange(day, selectedMonth, selectedYear);
  };

  const handleMonthChange = (month: string) => {
    setSelectedMonth(month);
    // Adjust day if it exceeds the new month's days
    const daysInNewMonth = new Date(
      parseInt(selectedYear),
      parseInt(month) + 1,
      0
    ).getDate();
    const adjustedDay = Math.min(
      parseInt(selectedDay),
      daysInNewMonth
    ).toString();
    setSelectedDay(adjustedDay);
    handleDateChange(adjustedDay, month, selectedYear);
  };

  const handleYearChange = (year: string) => {
    setSelectedYear(year);
    // Adjust day if it exceeds the new year's February days (leap year consideration)
    const daysInNewMonth = new Date(
      parseInt(year),
      parseInt(selectedMonth) + 1,
      0
    ).getDate();
    const adjustedDay = Math.min(
      parseInt(selectedDay),
      daysInNewMonth
    ).toString();
    setSelectedDay(adjustedDay);
    handleDateChange(adjustedDay, selectedMonth, year);
  };

  return (
    <div className={cn('space-y-4', className)}>
      {label && (
        <Label className='text-slate-300 font-medium text-lg'>{label}</Label>
      )}

      <div className='grid grid-cols-3 gap-4'>
        {/* Day Dropdown */}
        <div className='space-y-2'>
          <Label className='text-slate-400 text-sm font-medium'>Day</Label>
          <Select
            value={selectedDay}
            onValueChange={handleDayChange}
            disabled={disabled}
          >
            <SelectTrigger className='h-16 bg-slate-800/80 backdrop-blur-sm border-2 border-slate-600 text-white focus:border-green-500 focus:ring-green-500/20 rounded-xl transition-all duration-300 shadow-lg'>
              <SelectValue placeholder='Day' />
            </SelectTrigger>
            <SelectContent className='bg-slate-800 border-slate-600'>
              {days.map((day) => (
                <SelectItem
                  key={day.value}
                  value={day.value}
                  className='text-white hover:bg-slate-700'
                >
                  {day.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Month Dropdown */}
        <div className='space-y-2'>
          <Label className='text-slate-400 text-sm font-medium'>Month</Label>
          <Select
            value={selectedMonth}
            onValueChange={handleMonthChange}
            disabled={disabled}
          >
            <SelectTrigger className='h-16 bg-slate-800/80 backdrop-blur-sm border-2 border-slate-600 text-white focus:border-green-500 focus:ring-green-500/20 rounded-xl transition-all duration-300 shadow-lg'>
              <SelectValue placeholder='Month' />
            </SelectTrigger>
            <SelectContent className='bg-slate-800 border-slate-600'>
              {months.map((month) => (
                <SelectItem
                  key={month.value}
                  value={month.value}
                  className='text-white hover:bg-slate-700'
                >
                  {month.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Year Dropdown */}
        <div className='space-y-2'>
          <Label className='text-slate-400 text-sm font-medium'>Year</Label>
          <Select
            value={selectedYear}
            onValueChange={handleYearChange}
            disabled={disabled}
          >
            <SelectTrigger className='h-16 bg-slate-800/80 backdrop-blur-sm border-2 border-slate-600 text-white focus:border-green-500 focus:ring-green-500/20 rounded-xl transition-all duration-300 shadow-lg'>
              <SelectValue placeholder='Year' />
            </SelectTrigger>
            <SelectContent className='bg-slate-800 border-slate-600 max-h-60'>
              {years.map((year) => (
                <SelectItem
                  key={year.value}
                  value={year.value}
                  className='text-white hover:bg-slate-700'
                >
                  {year.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Selected Date Display */}
      {date && (
        <div className='flex items-center justify-between p-4 bg-slate-800/60 backdrop-blur-sm rounded-xl border border-slate-700'>
          <div className='flex items-center space-x-3'>
            <CalendarIcon className='h-5 w-5 text-slate-400' />
            <span className='text-white text-lg font-medium'>
              {format(date, 'MMMM dd, yyyy')}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

// Custom Calendar Component using MUI
function CustomCalendar({
  selectedDate,
  onDateSelect,
  disabled = false,
  className,
}: {
  selectedDate?: Date;
  onDateSelect: (date: Date | undefined) => void;
  disabled?: boolean;
  className?: string;
}) {
  const handleDateChange = (date: Date | null) => {
    onDateSelect(date || undefined);
  };

  // Ensure we have a valid date or null
  const dateValue =
    selectedDate instanceof Date && !isNaN(selectedDate.getTime())
      ? selectedDate
      : null;

  return (
    <div
      className={cn(
        'bg-slate-800/60 backdrop-blur-sm rounded-xl border border-slate-700 p-4',
        className
      )}
    >
      <ThemeProvider theme={darkTheme}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <StaticDatePicker
            value={dateValue}
            onChange={handleDateChange}
            disabled={disabled}
            displayStaticWrapperAs='desktop'
            openTo='day'
            slotProps={{
              toolbar: {
                hidden: true,
              },
            }}
            className='text-xl'
          />
        </LocalizationProvider>
      </ThemeProvider>
    </div>
  );
}

export function DatePicker({
  date,
  onDateChange,
  placeholder = 'Select date',
  disabled = false,
  className,
  label,
}: DatePickerProps) {
  const handleDateSelect = (selectedDate: Date | undefined) => {
    // Ensure we're passing a valid date or undefined
    const validDate =
      selectedDate instanceof Date && !isNaN(selectedDate.getTime())
        ? selectedDate
        : undefined;
    onDateChange?.(validDate);
  };

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {label && (
        <Label className='px-1 text-slate-300 font-medium'>{label}</Label>
      )}

      <CustomCalendar
        selectedDate={date}
        onDateSelect={handleDateSelect}
        disabled={disabled}
      />
    </div>
  );
}

export function InlineDatePicker({
  date,
  onDateChange,
  placeholder = 'Select date',
  disabled = false,
  className,
  label,
}: InlineDatePickerProps) {
  const handleDateSelect = (selectedDate: Date | undefined) => {
    // Ensure we're passing a valid date or undefined
    const validDate =
      selectedDate instanceof Date && !isNaN(selectedDate.getTime())
        ? selectedDate
        : undefined;
    onDateChange?.(validDate);
  };

  // Format the date for display - ensure it's a valid date
  const formattedDate = (() => {
    if (date instanceof Date && !isNaN(date.getTime())) {
      return format(date, 'MMM dd, yyyy');
    }
    if (date && typeof date === 'string') {
      const parsedDate = new Date(date);
      if (!isNaN(parsedDate.getTime())) {
        return format(parsedDate, 'MMM dd, yyyy');
      }
    }
    return placeholder;
  })();

  console.log(formattedDate, date);
  return (
    <div className={cn('space-y-4', className)}>
      {label && (
        <Label className='text-slate-300 font-medium text-lg'>{label}</Label>
      )}

      {/* Selected Date Display */}
      <div className='flex items-center justify-between p-4 bg-slate-800/60 backdrop-blur-sm rounded-xl border border-slate-700'>
        <div className='flex items-center space-x-3'>
          <CalendarIcon className='h-5 w-5 text-slate-400' />
          <span className='text-white text-lg font-medium'>
            {formattedDate}
          </span>
        </div>
      </div>

      {/* Always Visible Calendar */}
      <CustomCalendar
        selectedDate={date}
        onDateSelect={handleDateSelect}
        disabled={disabled}
      />
    </div>
  );
}

export { DropdownDatePicker };
